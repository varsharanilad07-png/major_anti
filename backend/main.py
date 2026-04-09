from fastapi import FastAPI, Depends, HTTPException, status, WebSocket, WebSocketDisconnect
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.orm import Session
from typing import List, Dict, Any
import json

import models, schemas, auth, database, prediction_service
from database import engine, get_db

# Create tables
models.Base.metadata.create_all(bind=engine)

app = FastAPI(title="PCOS/Thyroid Healthcare App")

# CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# WebSocket Manager
class ConnectionManager:
    def __init__(self):
        self.active_connections: Dict[int, WebSocket] = {}

    async def connect(self, user_id: int, websocket: WebSocket):
        await websocket.accept()
        self.active_connections[user_id] = websocket

    def disconnect(self, user_id: int):
        if user_id in self.active_connections:
            del self.active_connections[user_id]

    async def send_personal_message(self, message: str, user_id: int):
        if user_id in self.active_connections:
            await self.active_connections[user_id].send_text(message)

manager = ConnectionManager()

@app.websocket("/ws/{user_id}")
async def websocket_endpoint(websocket: WebSocket, user_id: int):
    await manager.connect(user_id, websocket)
    try:
        while True:
            data = await websocket.receive_text()
            # Handle incoming messages if needed
    except WebSocketDisconnect:
        manager.disconnect(user_id)

# --- AUTH ROUTES ---

@app.post("/register", response_model=schemas.UserResponse)
def register(user: schemas.UserCreate, db: Session = Depends(get_db)):
    db_user = db.query(models.User).filter(models.User.email == user.email).first()
    if db_user:
        raise HTTPException(status_code=400, detail="Email already registered")
    
    hashed_password = auth.get_password_hash(user.password)
    new_user = models.User(
        name=user.name,
        email=user.email,
        hashed_password=hashed_password,
        role=user.role
    )
    db.add(new_user)
    db.commit()
    db.refresh(new_user)
    
    # Create empty profile
    if user.role == "patient":
        profile = models.PatientProfile(user_id=new_user.id)
        db.add(profile)
    else:
        profile = models.DoctorProfile(user_id=new_user.id, specialization="General Healthcare")
        db.add(profile)
    
    db.commit()
    return new_user

@app.post("/login", response_model=schemas.Token)
def login(user_data: schemas.UserLogin, db: Session = Depends(get_db)):
    user = db.query(models.User).filter(models.User.email == user_data.email).first()
    if not user or not auth.verify_password(user_data.password, user.hashed_password):
        raise HTTPException(status_code=401, detail="Invalid credentials")
    
    access_token = auth.create_access_token(data={"sub": user.email})
    return {"access_token": access_token, "token_type": "bearer", "role": user.role}

@app.get("/me", response_model=schemas.UserResponse)
def get_me(current_user: models.User = Depends(auth.get_current_user)):
    return current_user

# --- PREDICTION ROUTES ---

@app.post("/predict")
def predict_health(request: schemas.HealthPredictionRequest, current_user: models.User = Depends(auth.get_current_user), db: Session = Depends(get_db)):
    if current_user.role != "patient":
        raise HTTPException(status_code=403, detail="Only patients can use prediction")
    
    prediction = prediction_service.prediction_service.predict(request.features)
    
    # Calculate BMI (assuming weight and height are features or from profile)
    # Features index: 1 is BMI if provided, or we can calculate it from profile height/weight
    bmi = request.features[1] 
    
    # Store in HealthRecords
    record = models.HealthRecord(
        patient_id=current_user.id,
        prediction_result=prediction,
        bmi=bmi,
        notes=f"Generated via ensemble voting."
    )
    db.add(record)
    db.commit()
    
    return prediction

@app.get("/history", response_model=List[schemas.HealthRecordResponse])
def get_history(current_user: models.User = Depends(auth.get_current_user), db: Session = Depends(get_db)):
    records = db.query(models.HealthRecord).filter(models.HealthRecord.patient_id == current_user.id).order_by(models.HealthRecord.timestamp.desc()).all()
    return records

# --- APPOINTMENT ROUTES ---

@app.post("/appointments", response_model=schemas.AppointmentResponse)
def book_appointment(appointment: schemas.AppointmentCreate, current_user: models.User = Depends(auth.get_current_user), db: Session = Depends(get_db)):
    new_app = models.Appointment(
        patient_id=current_user.id,
        doctor_id=appointment.doctor_id,
        type=appointment.type,
        date=appointment.date
    )
    db.add(new_app)
    db.commit()
    db.refresh(new_app)
    return new_app

@app.get("/appointments", response_model=List[schemas.AppointmentResponse])
def list_appointments(current_user: models.User = Depends(auth.get_current_user), db: Session = Depends(get_db)):
    if current_user.role == "patient":
        return db.query(models.Appointment).filter(models.Appointment.patient_id == current_user.id).all()
    else:
        return db.query(models.Appointment).filter(models.Appointment.doctor_id == current_user.id).all()

@app.patch("/appointments/{app_id}")
async def update_appointment(app_id: int, status_update: Dict[str, str], current_user: models.User = Depends(auth.get_current_user), db: Session = Depends(get_db)):
    app_obj = db.query(models.Appointment).filter(models.Appointment.id == app_id).first()
    if not app_obj:
        raise HTTPException(status_code=404, detail="Appointment not found")
    
    new_status = status_update.get("status")
    app_obj.status = new_status
    db.commit()
    
    # Notify patient via WebSocket
    notification = {
        "type": "APPOINTMENT_UPDATE",
        "id": app_id,
        "status": new_status,
        "message": f"Your appointment has been {new_status}.",
        "timestamp": datetime.now().isoformat()
    }
    await manager.send_personal_message(json.dumps(notification), app_obj.patient_id)
    
    return app_obj

@app.get("/doctors", response_model=List[schemas.UserResponse])
def get_doctors(db: Session = Depends(get_db)):
    return db.query(models.User).filter(models.User.role == "doctor").all()

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
