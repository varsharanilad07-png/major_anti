from pydantic import BaseModel, EmailStr
from typing import Optional, List, Dict, Any
from datetime import datetime

class UserBase(BaseModel):
    name: str
    email: EmailStr
    role: str

class UserCreate(UserBase):
    password: str

class UserLogin(BaseModel):
    email: EmailStr
    password: str

class UserResponse(UserBase):
    id: int
    class Config:
        from_attributes = True

class Token(BaseModel):
    access_token: str
    token_type: str
    role: str

class PatientProfileSchema(BaseModel):
    age: int
    weight: float
    height: float
    lifestyle: Dict[str, Any]
    symptoms: Dict[str, Any]

class HealthPredictionRequest(BaseModel):
    features: List[float] # 15 features: [age, bmi, cycle_regularity, hair_growth, skin_darkening, weight_gain, fast_food, stress, thyroid_symptoms, period_pain, hair_loss, acne, fatigue, cold_sensitivity, mood_swings]

class HealthRecordResponse(BaseModel):
    id: int
    prediction_result: Dict[str, str]
    bmi: float
    timestamp: datetime
    class Config:
        from_attributes = True

class AppointmentCreate(BaseModel):
    doctor_id: int
    type: str # "In-person" or "Video Call"
    date: datetime

class AppointmentResponse(BaseModel):
    id: int
    patient_id: int
    doctor_id: int
    status: str
    type: str
    date: datetime
    class Config:
        from_attributes = True
