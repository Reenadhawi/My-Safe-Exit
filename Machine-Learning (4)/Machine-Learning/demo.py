"""Model demo: classify sample readings and print the result.

Run from the Machine-Learning folder:   python demo.py
Uses rows from Dataset/smoke_detection_iot.csv if present, otherwise two built-in example readings.
Academic prototype: the label is a classification from a model, not a confirmed fire.
"""
import os
import pandas as pd
from ml_inference import FireRiskClassifier

ROOT = os.path.dirname(os.path.abspath(__file__))
clf = FireRiskClassifier(os.path.join(ROOT, "Models"))
print("Selected model:", clf.meta["selected_model"], "| features:", len(clf.features))

csv = os.path.join(ROOT, "Dataset", "smoke_detection_iot.csv")
samples = []
if os.path.exists(csv):
    df = pd.read_csv(csv)
    for lab in (0, 1):
        for _, row in df[df["Fire Alarm"] == lab].sample(3, random_state=7).iterrows():
            samples.append((int(lab), row[clf.features].to_dict()))
else:
    samples = [(0, {"Temperature[C]": 20.0, "Humidity[%]": 55.0, "TVOC[ppb]": 0, "eCO2[ppm]": 400, "Raw H2": 12800,
                    "Raw Ethanol": 20000, "Pressure[hPa]": 939.7, "PM1.0": 0, "PM2.5": 0, "NC0.5": 0, "NC1.0": 0, "NC2.5": 0})]

print("\nDataset label -> model output")
for actual, reading in samples:
    r = clf.predict(reading)
    print(f"  actual={actual}  ->  {r['label']:<20} (risk_probability={r['risk_probability']})")
print("\nNote: the dataset label is not independent confirmation of a real fire.")
