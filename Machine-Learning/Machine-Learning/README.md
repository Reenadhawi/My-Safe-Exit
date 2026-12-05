# Machine Learning: My Safe Exit

Classifies one set of environmental readings as **Normal** or **Potential Fire Risk**.
Academic prototype (Senior Project I). Not a certified fire alarm.

## Folder layout
```
Machine-Learning/
├── Dataset/            smoke_detection_iot.csv (see Dataset/README.md)
├── Notebooks/          My_Safe_Exit_ML_Notebook.ipynb, figures/, results/
├── Models/             random forest, decision tree, selected model, metadata (.pkl / .json)
├── Tests/              test_ml.py, test_results.txt
├── ml_inference.py     helper used by the Flask backend
├── run_all.py          runs the whole pipeline + tests without Jupyter
├── demo.py             model demo: classifies sample readings
└── requirements.txt
```

## Run
Without Jupyter (one command: runs the whole pipeline, then the 23 tests):
```
pip install scikit-learn pandas numpy joblib matplotlib
python run_all.py
```
With Jupyter:
```
pip install -r requirements.txt
cd Notebooks && jupyter notebook My_Safe_Exit_ML_Notebook.ipynb     # Run All (writes figures/, results/, ../Models/)
cd .. && python -m unittest discover -s Tests -v                    # 23 tests
```

Model demo: `python demo.py`

## Use in the backend
```python
from ml_inference import FireRiskClassifier, InvalidReadingError
clf = FireRiskClassifier("Models")        # load once at startup
result = clf.predict(reading)             # dict with the 12 features below
# {"prediction": 0|1, "label": "Normal"|"Potential Fire Risk", "risk_probability": 0.0-1.0}
```
`InvalidReadingError` -> return HTTP 400. Install the scikit-learn version in `requirements.txt` (also stored in the metadata).

**Input keys (dataset units):** Temperature[C], Humidity[%], TVOC[ppb], eCO2[ppm], Raw H2, Raw Ethanol, Pressure[hPa], PM1.0, PM2.5, NC0.5, NC1.0, NC2.5

## Evaluation (session-aware model selection)
Random Forest and Decision Tree are compared with accuracy, precision, recall, F1-score, false alarm rate and confusion matrices
under three views: random split (optimistic), chronological split, and leave-one-session-out CV (used for selection).
Tables are in `Notebooks/results/`, plots in `Notebooks/figures/`.

## Source of each input (to confirm with the hardware student)
| Feature | Sensor category | Status |
|---|---|---|
| Temperature[C] | Temperature sensor | Likely available; confirm unit |
| Humidity[%], Pressure[hPa] | Environment | Not in the current design; confirm |
| TVOC[ppb], eCO2[ppm], Raw H2, Raw Ethanol | Gas-related | Not provided by every gas sensor; confirm |
| PM1.0, PM2.5, NC0.5, NC1.0, NC2.5 | Smoke / particulate | Needs a particulate measurement; confirm |

If the final sensors cannot provide a feature: choose sensors that do, or retrain the model on the available features.

## Limitations
1. `Fire Alarm` is a dataset label, not proof of a real fire.
2. Random-split scores are optimistic; results depend strongly on the recording session.
3. The model expects the dataset's variables and units. The final prototype sensors may not provide the same measurements,
   so readings must be calibrated or the model retrained after the sensors are finalized.

## Technologies
Python, pandas, NumPy, scikit-learn (Random Forest, Decision Tree), joblib, matplotlib, unittest.
