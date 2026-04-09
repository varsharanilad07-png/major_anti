import joblib
import numpy as np
import os
from collections import Counter

class PredictionService:
    def __init__(self):
        self.models = {}
        self.model_names = ['logistic_model.pkl', 'random_forest.pkl', 'xgboost_model.pkl']
        self.base_path = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), 'ml_models')
        self.load_models()

    def load_models(self):
        for name in self.model_names:
            path = os.path.join(self.base_path, name)
            if os.path.exists(path):
                self.models[name] = joblib.load(path)
                print(f"Loaded {name}")
            else:
                print(f"Model {name} not found at {path}")

    def predict(self, features: list):
        """
        Perform ensemble prediction (majority voting)
        Features (15): 
        [0:Age, 1:BMI, 2:Cycle_Regularity, 3:Hair_Growth, 4:Skin_Darkening, 
         5:Weight_Gain, 6:Fast_Food, 7:Stress, 8:Thyroid_Symptoms, 9:Period_Pain,
         10:Hair_Loss, 11:Acne, 12:Fatigue, 13:Cold_Sensitivity, 14:Mood_Swings]
        """
        if not self.models or len(features) < 15:
            return {"pcod_risk": "Low", "thyroid_risk": "Low"}

        X = np.array(features).reshape(1, -1)
        results = []
        
        for model in self.models.values():
            pred = model.predict(X)[0]
            results.append(pred)

        # Majority voting for general metabolic risk / PCOD
        vote_counts = Counter(results)
        majority_vote = vote_counts.most_common(1)[0][0]
        
        pcod_risk = "High" if majority_vote == 1 else "Low"
        
        # Thyroid Heuristic (Features 12, 13, 10, 14)
        thyroid_score = features[12] + features[13] + features[10] + features[14]
        if thyroid_score >= 3:
            thyroid_risk = "High"
        elif thyroid_score >= 1:
            thyroid_risk = "Medium"
        else:
            thyroid_risk = "Low"

        return {
            "pcod_risk": pcod_risk,
            "thyroid_risk": thyroid_risk
        }

prediction_service = PredictionService()
