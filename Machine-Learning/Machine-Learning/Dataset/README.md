# Dataset

**Smoke Detection Dataset** (deepcontractor), Kaggle:
https://www.kaggle.com/datasets/deepcontractor/smoke-detection-dataset

Expected file: `smoke_detection_iot.csv` (62,630 rows, 16 columns). Check the license shown on the Kaggle page before redistributing the file.

- Target column: `Fire Alarm` (0 / 1). This is the **dataset's own label**, not independent confirmation of a real fire.
- The file is a concatenation of **5 recording sessions** (the `CNT` counter restarts at each session); rows are not stored in time order.
