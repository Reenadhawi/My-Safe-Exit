"""ML inference helper for the My Safe Exit Flask backend.

Usage in Flask:
    from ml_inference import FireRiskClassifier, InvalidReadingError
    clf = FireRiskClassifier("Models")          # load once at startup
    result = clf.predict(reading_dict)          # reading_dict uses the exact feature names

Input : dict with every feature listed in the metadata ("feature_names"), numeric values in DATASET units.
Output: {"prediction": 0|1, "label": "Normal"|"Potential Fire Risk", "risk_probability": float}

Academic prototype only. Not a certified fire alarm.
"""
import math
import os
import joblib
import pandas as pd


class InvalidReadingError(ValueError):
    """Raised when a reading is missing features or contains non-numeric / non-finite values."""


class FireRiskClassifier:
    def __init__(self, models_dir="Models",
                 model_file="my_safe_exit_fire_model.pkl",
                 metadata_file="my_safe_exit_model_metadata.pkl"):
        self.model = joblib.load(os.path.join(models_dir, model_file))
        self.meta = joblib.load(os.path.join(models_dir, metadata_file))
        self.features = list(self.meta["feature_names"])

    def _validate(self, reading):
        if not isinstance(reading, dict):
            raise InvalidReadingError("Reading must be a JSON object / dict.")
        missing = [f for f in self.features if f not in reading]
        if missing:
            raise InvalidReadingError(f"Missing features: {missing}")
        clean = {}
        for f in self.features:
            try:
                v = float(reading[f])
            except (TypeError, ValueError):
                raise InvalidReadingError(f"Feature '{f}' is not numeric: {reading[f]!r}")
            if not math.isfinite(v):
                raise InvalidReadingError(f"Feature '{f}' is not a finite number.")
            clean[f] = v
        return clean

    def predict(self, reading):
        row = pd.DataFrame([self._validate(reading)], columns=self.features)
        pred = int(self.model.predict(row)[0])
        prob = float(self.model.predict_proba(row)[0][1])
        return {"prediction": pred,
                "label": "Potential Fire Risk" if pred == 1 else "Normal",
                "risk_probability": round(prob, 4)}
