"""Unit, integration and data tests for the My Safe Exit ML component.

Run from the Machine-Learning folder:
    python -m unittest discover -s Tests -v
Requires the trained models in Models/ (run the notebook first) and, for the data tests, Dataset/smoke_detection_iot.csv.
"""
import json
import math
import sys
import unittest
from pathlib import Path

import joblib
import pandas as pd
import sklearn

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT))
from ml_inference import FireRiskClassifier, InvalidReadingError  # noqa: E402

MODELS = ROOT / "Models"
RESULTS = ROOT / "Notebooks" / "results"
CSV = ROOT / "Dataset" / "smoke_detection_iot.csv"
FEATURES = ["Temperature[C]", "Humidity[%]", "TVOC[ppb]", "eCO2[ppm]", "Raw H2", "Raw Ethanol",
            "Pressure[hPa]", "PM1.0", "PM2.5", "NC0.5", "NC1.0", "NC2.5"]
NORMAL = {"Temperature[C]": 20.0, "Humidity[%]": 55.0, "TVOC[ppb]": 0, "eCO2[ppm]": 400, "Raw H2": 12800,
          "Raw Ethanol": 20000, "Pressure[hPa]": 939.7, "PM1.0": 0.0, "PM2.5": 0.0,
          "NC0.5": 0.0, "NC1.0": 0.0, "NC2.5": 0.0}


class UnitTestsInputValidation(unittest.TestCase):
    """Unit tests: FireRiskClassifier input validation and output format."""

    @classmethod
    def setUpClass(cls):
        cls.clf = FireRiskClassifier(str(MODELS))

    def test_output_has_required_fields_and_types(self):
        r = self.clf.predict(NORMAL)
        self.assertEqual(set(r), {"prediction", "label", "risk_probability"})
        self.assertIn(r["prediction"], (0, 1))
        self.assertIn(r["label"], ("Normal", "Potential Fire Risk"))
        self.assertTrue(0.0 <= r["risk_probability"] <= 1.0)

    def test_label_matches_prediction(self):
        r = self.clf.predict(NORMAL)
        self.assertEqual(r["label"], "Potential Fire Risk" if r["prediction"] == 1 else "Normal")

    def test_missing_feature_rejected(self):
        bad = dict(NORMAL); bad.pop("PM2.5")
        with self.assertRaises(InvalidReadingError):
            self.clf.predict(bad)

    def test_empty_reading_rejected(self):
        with self.assertRaises(InvalidReadingError):
            self.clf.predict({})

    def test_non_dict_rejected(self):
        with self.assertRaises(InvalidReadingError):
            self.clf.predict([1, 2, 3])

    def test_non_numeric_value_rejected(self):
        with self.assertRaises(InvalidReadingError):
            self.clf.predict({**NORMAL, "Humidity[%]": "abc"})

    def test_none_value_rejected(self):
        with self.assertRaises(InvalidReadingError):
            self.clf.predict({**NORMAL, "TVOC[ppb]": None})

    def test_nan_and_inf_rejected(self):
        for bad in (float("nan"), float("inf"), -float("inf")):
            with self.subTest(value=bad):
                with self.assertRaises(InvalidReadingError):
                    self.clf.predict({**NORMAL, "eCO2[ppm]": bad})

    def test_extra_keys_ignored_and_key_order_irrelevant(self):
        shuffled = dict(reversed(list(NORMAL.items())))
        shuffled["sensor_id"] = "S01"
        self.assertEqual(self.clf.predict(shuffled), self.clf.predict(NORMAL))

    def test_numeric_strings_accepted(self):
        as_text = {k: str(v) for k, v in NORMAL.items()}
        self.assertEqual(self.clf.predict(as_text), self.clf.predict(NORMAL))


class IntegrationTestsModels(unittest.TestCase):
    """Integration tests: saved models, metadata, notebook results and the backend-style JSON flow."""

    @classmethod
    def setUpClass(cls):
        cls.meta = joblib.load(MODELS / "my_safe_exit_model_metadata.pkl")
        cls.models = {n: joblib.load(MODELS / f"my_safe_exit_{n}.pkl")
                      for n in ("random_forest", "decision_tree", "fire_model")}

    def test_all_model_files_load(self):
        self.assertEqual(len(self.models), 3)

    def test_metadata_features_match_models(self):
        self.assertEqual(list(self.meta["feature_names"]), FEATURES)
        for name, m in self.models.items():
            with self.subTest(model=name):
                self.assertEqual(m.n_features_in_, len(FEATURES))
                self.assertEqual(list(m.feature_names_in_), FEATURES)

    def test_sklearn_version_matches_metadata(self):
        self.assertEqual(self.meta["sklearn_version"], sklearn.__version__,
                         "Install the scikit-learn version recorded in the metadata.")

    def test_selected_model_is_one_of_the_two_compared(self):
        self.assertIn(self.meta["selected_model"], ("Random Forest", "Decision Tree"))
        sel = self.meta["selected_model"].replace(" ", "_").lower()
        a, b = self.models["fire_model"], self.models[sel]
        self.assertEqual(type(a), type(b))

    def test_selection_matches_saved_session_cv_results(self):
        df = pd.read_csv(RESULTS / "session_cv_results.csv", index_col=0)
        best = df.sort_values(["F1-score", "False Alarm Rate"], ascending=[False, True]).index[0]
        self.assertEqual(self.meta["selected_model"], best)

    def test_class_mapping_and_warning_present(self):
        self.assertEqual(self.meta["class_mapping"]["0"], "Normal")
        self.assertIn("Potential Fire Risk", self.meta["class_mapping"]["1"])
        self.assertIn("not independent confirmation", self.meta["warning"])

    def test_backend_json_round_trip(self):
        clf = FireRiskClassifier(str(MODELS))
        request_body = json.dumps(NORMAL)                  # what the backend receives from the ESP32 / test client
        response = clf.predict(json.loads(request_body))
        decoded = json.loads(json.dumps(response))         # what the backend returns as JSON
        self.assertEqual(decoded["label"], response["label"])
        self.assertFalse(math.isnan(decoded["risk_probability"]))

    @unittest.skipUnless(CSV.exists(), "dataset not present")
    def test_dataset_rows_flow_through_pipeline(self):
        clf = FireRiskClassifier(str(MODELS))
        df = pd.read_csv(CSV)
        for label in (0, 1):
            sample = df[df["Fire Alarm"] == label].sample(200, random_state=1)
            preds = [clf.predict(r)["prediction"] for r in sample[FEATURES].to_dict("records")]
            self.assertTrue(all(p in (0, 1) for p in preds))
            # sanity check only (rows come from the training data, so this is NOT a performance result)
            self.assertGreater(sum(p == label for p in preds) / len(preds), 0.9)


@unittest.skipUnless(CSV.exists(), "dataset not present")
class DataTests(unittest.TestCase):
    """Data tests on the dataset file."""

    @classmethod
    def setUpClass(cls):
        cls.df = pd.read_csv(CSV)

    def test_shape_and_columns(self):
        self.assertEqual(self.df.shape, (62630, 16))
        for c in FEATURES + ["Fire Alarm", "UTC", "CNT"]:
            self.assertIn(c, self.df.columns)

    def test_no_missing_values_or_full_duplicates(self):
        self.assertEqual(int(self.df.isna().sum().sum()), 0)
        self.assertEqual(int(self.df.duplicated().sum()), 0)

    def test_target_is_binary_with_known_counts(self):
        self.assertEqual(self.df["Fire Alarm"].value_counts().to_dict(), {1: 44757, 0: 17873})

    def test_five_recording_sessions_from_cnt_restarts(self):
        self.assertEqual(int((self.df["CNT"].diff() < 0).sum()) + 1, 5)

    def test_value_ranges(self):
        self.assertTrue(self.df["Humidity[%]"].between(0, 100).all())
        self.assertTrue((self.df[["TVOC[ppb]", "eCO2[ppm]", "PM1.0", "PM2.5"]] >= 0).all().all())


if __name__ == "__main__":
    unittest.main(verbosity=2)
