import joblib
import numpy as np
from sklearn.linear_model import LogisticRegression
from sklearn.ensemble import RandomForestClassifier
try:
    from xgboost import XGBClassifier
except ImportError:
    XGBClassifier = None
import os

def generate_models():
    # Synthetic data for training
    # Features (15): 
    # [0:Age, 1:BMI, 2:Cycle_Regularity, 3:Hair_Growth, 4:Skin_Darkening, 
    #  5:Weight_Gain, 6:Fast_Food, 7:Stress, 8:Thyroid_Symptoms, 9:Period_Pain,
    #  10:Hair_Loss, 11:Acne, 12:Fatigue, 13:Cold_Sensitivity, 14:Mood_Swings]
    
    n_samples = 1000
    X = np.random.rand(n_samples, 15)
    
    # Scale age and BMI to realistic ranges
    X[:, 0] = X[:, 0] * 50 + 15  # Age 15-65
    X[:, 1] = X[:, 1] * 20 + 15  # BMI 15-35
    
    # Binary symptoms (0 or 1)
    X[:, 2:] = (X[:, 2:] > 0.5).astype(float)
    
    # Create somewhat realistic PCOD labels (y1)
    # Correlation: High BMI, Irregular Cycle, Hair Growth, Weight Gain, Acne
    y1 = ((X[:, 1] > 28) & (X[:, 2] == 1) | (X[:, 3] == 1) | (X[:, 11] == 1)).astype(int)
    
    # Create somewhat realistic Thyroid labels (y2)
    # Correlation: Fatigue, Cold Sensitivity, Mood Swings, Hair Loss
    y2 = ((X[:, 12] == 1) & (X[:, 13] == 1) | (X[:, 10] == 1) | (X[:, 14] == 1)).astype(int)
    
    # We combine them or train separately. For simplicity in this demo, let's use y1 as the primary target.
    # In the prediction service, we will handle multi-risk.
    y = y1 

    # 1. Logistic Regression
    lr_model = LogisticRegression()
    lr_model.fit(X, y)
    joblib.dump(lr_model, os.path.join('ml_models', 'logistic_model.pkl'))
    print("Generated 15-feature logistic_model.pkl")

    # 2. Random Forest
    rf_model = RandomForestClassifier()
    rf_model.fit(X, y)
    joblib.dump(rf_model, os.path.join('ml_models', 'random_forest.pkl'))
    print("Generated 15-feature random_forest.pkl")

    # 3. XGBoost
    if XGBClassifier:
        xgb_model = XGBClassifier(use_label_encoder=False, eval_metric='logloss')
        xgb_model.fit(X, y)
        joblib.dump(xgb_model, os.path.join('ml_models', 'xgboost_model.pkl'))
        print("Generated 15-feature xgboost_model.pkl")
    else:
        xgb_placeholder = RandomForestClassifier()
        xgb_placeholder.fit(X, y)
        joblib.dump(xgb_placeholder, os.path.join('ml_models', 'xgboost_model.pkl'))
        print("Generated 15-feature xgboost_model.pkl (as RF placeholder)")

if __name__ == "__main__":
    generate_models()
