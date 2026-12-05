"""Run the whole ML pipeline without Jupyter, then run the tests.

Usage (from the Machine-Learning folder):
    pip install scikit-learn pandas numpy joblib matplotlib
    python run_all.py

Same code as Notebooks/My_Safe_Exit_ML_Notebook.ipynb. Writes figures/ and results/ into Notebooks/ and the models into Models/.
"""
import os, subprocess, sys
import matplotlib
matplotlib.use("Agg")                      # save figures to files, no windows
ROOT = os.path.dirname(os.path.abspath(__file__))
os.chdir(os.path.join(ROOT, "Notebooks"))  # the notebook paths are relative to Notebooks/
display = print

# ---------------- notebook code ----------------
import os, json, warnings
import numpy as np
import pandas as pd
import matplotlib
import matplotlib.pyplot as plt
import joblib, sklearn
from sklearn.model_selection import train_test_split
from sklearn.ensemble import RandomForestClassifier
from sklearn.tree import DecisionTreeClassifier
from sklearn.metrics import (accuracy_score, precision_score, recall_score,
                             f1_score, confusion_matrix)
warnings.filterwarnings("ignore")
MODELS_DIR = "../Models"          # repo layout: Machine-Learning/Notebooks (this file) and Machine-Learning/Models
for d in ["figures", "results", MODELS_DIR]:
    os.makedirs(d, exist_ok=True)
RANDOM_STATE = 42
TARGET = "Fire Alarm"
# Kaggle: Smoke Detection Dataset (deepcontractor). Put the CSV in Machine-Learning/Dataset/ (see Dataset/README.md).
CSV_CANDIDATES = ["smoke_detection_iot.csv", "../Dataset/smoke_detection_iot.csv"]
CSV_PATH = next((p for p in CSV_CANDIDATES if os.path.exists(p)), None)
if CSV_PATH is None:
    raise FileNotFoundError("smoke_detection_iot.csv not found. Download it from Kaggle into ../Dataset/")
print("scikit-learn version:", sklearn.__version__)

df = pd.read_csv(CSV_PATH)
print("Rows, columns:", df.shape)
# The file is a concatenation of recording sessions: the counter column CNT restarts at 0 for each new session.
df["session"] = (df["CNT"].diff() < 0).cumsum()      # computed in FILE order, before any sorting
display(df.head())
print(df.dtypes)
print("\nMissing values per column:\n", df.isna().sum())
print("\nDuplicate full rows:", df.duplicated().sum())
print("\nTarget counts:\n", df[TARGET].value_counts())
print("\nTarget proportions:\n", df[TARGET].value_counts(normalize=True).round(4))
print("\nDuplicates when ignoring the time/counter columns:", df.duplicated(subset=[c for c in df.columns if c not in ["Unnamed: 0", "UTC", "CNT", "session"]]).sum())

sessions = df.groupby("session").agg(rows=("CNT", "size"), start_utc=("UTC", "min"), end_utc=("UTC", "max"),
                                     share_label_1=(TARGET, "mean"))
sessions["start"] = pd.to_datetime(sessions["start_utc"], unit="s")
sessions["end"] = pd.to_datetime(sessions["end_utc"], unit="s")
print("\nRecording sessions detected from CNT restarts:")
display(sessions.drop(columns=["start_utc", "end_utc"]).round(4))
sessions.to_csv("results/sessions.csv")
print("UTC increasing in file order?", df["UTC"].is_monotonic_increasing)

ID_COLS = [c for c in ["Unnamed: 0", "UTC", "CNT", "session"] if c in df.columns]
FEATURES = [c for c in df.columns if c not in ID_COLS + [TARGET]
            and pd.api.types.is_numeric_dtype(df[c])]
print("Features (%d):" % len(FEATURES), FEATURES)

# 2.1 invalid / out-of-range value checks
checks = {
    "Humidity outside 0-100 %": int(((df["Humidity[%]"] < 0) | (df["Humidity[%]"] > 100)).sum()),
    "Negative TVOC": int((df["TVOC[ppb]"] < 0).sum()),
    "Negative eCO2": int((df["eCO2[ppm]"] < 0).sum()),
    "Negative PM1.0/PM2.5": int(((df["PM1.0"] < 0) | (df["PM2.5"] < 0)).sum()),
    "Negative particle counts (NC*)": int((df[["NC0.5", "NC1.0", "NC2.5"]] < 0).sum().sum()),
    "Pressure outside 300-1100 hPa": int(((df["Pressure[hPa]"] < 300) | (df["Pressure[hPa]"] > 1100)).sum()),
    "Infinite values": int(np.isinf(df[FEATURES]).sum().sum()),
}
invalid_df = pd.Series(checks, name="count").to_frame()
display(invalid_df)
invalid_df.to_csv("results/invalid_value_checks.csv")
display(df[FEATURES].describe().T)
df[FEATURES].describe().T.to_csv("results/feature_summary.csv")

# 2.2 class distribution
counts = df[TARGET].value_counts().sort_index()
fig, ax = plt.subplots(figsize=(4, 3))
ax.bar(["Normal (0)", "Dataset-positive (1)"], counts.values)
for i, v in enumerate(counts.values):
    ax.text(i, v, str(v), ha="center", va="bottom")
ax.set_title("Class distribution (Fire Alarm label)")
plt.tight_layout(); plt.savefig("figures/class_distribution.png", dpi=150); plt.show()

# 2.3 feature distributions by class
n = len(FEATURES); cols = 4; rows = int(np.ceil(n / cols))
fig, axes = plt.subplots(rows, cols, figsize=(16, 3 * rows))
for ax, f in zip(axes.ravel(), FEATURES):
    for lab, name in [(0, "Normal"), (1, "Positive")]:
        ax.hist(df.loc[df[TARGET] == lab, f], bins=40, alpha=0.6, label=name)
    ax.set_title(f, fontsize=9)
axes.ravel()[0].legend()
for ax in axes.ravel()[n:]: ax.axis("off")
plt.tight_layout(); plt.savefig("figures/feature_distributions.png", dpi=150); plt.show()

# 2.4 correlation heatmap
corr = df[FEATURES + [TARGET]].corr()
fig, ax = plt.subplots(figsize=(8, 7))
im = ax.imshow(corr, vmin=-1, vmax=1, cmap="coolwarm")
ax.set_xticks(range(len(corr))); ax.set_xticklabels(corr.columns, rotation=90, fontsize=7)
ax.set_yticks(range(len(corr))); ax.set_yticklabels(corr.columns, fontsize=7)
plt.colorbar(im); ax.set_title("Correlation matrix")
plt.tight_layout(); plt.savefig("figures/correlation_matrix.png", dpi=150); plt.show()

# 2.5 label share per recording session (sessions differ strongly -> random split can be optimistic)
ss = sessions.sort_values("start_utc")
fig, ax = plt.subplots(figsize=(6, 3))
ax.bar([f"S{i}\n(n={r})" for i, r in zip(ss.index, ss["rows"])], ss["share_label_1"])
ax.set_ylabel("Share of label = 1"); ax.set_title("Label proportion per recording session (time order)")
plt.tight_layout(); plt.savefig("figures/label_per_session.png", dpi=150); plt.show()

if "UTC" in df.columns:
    df = df.sort_values("UTC").reset_index(drop=True)
before = len(df)
df = df.drop_duplicates().reset_index(drop=True)
print("Duplicates removed:", before - len(df))

# invalid values -> NaN -> median imputation (no-op on the original dataset, kept so the pipeline is complete)
df.loc[(df["Humidity[%]"] < 0) | (df["Humidity[%]"] > 100), "Humidity[%]"] = np.nan
df[FEATURES] = df[FEATURES].replace([np.inf, -np.inf], np.nan)
medians = df[FEATURES].median()
df[FEATURES] = df[FEATURES].fillna(medians)

X = df[FEATURES].copy()
y = df[TARGET].astype(int)
groups = df["session"].values
print("X shape:", X.shape, "| y counts:", y.value_counts().to_dict(), "| sessions:", np.unique(groups))

SENSOR_GROUPS = {
    "smoke_particulate": ["PM1.0", "PM2.5", "NC0.5", "NC1.0", "NC2.5"],
    "gas_related":       ["TVOC[ppb]", "eCO2[ppm]", "Raw H2", "Raw Ethanol"],
    "environment":       ["Temperature[C]", "Humidity[%]", "Pressure[hPa]"],
}
assert sorted(sum(SENSOR_GROUPS.values(), [])) == sorted(FEATURES), "Every feature must belong to one group"
FEATURE_ORDER = FEATURES                      # exact order used for training and for the backend

def build_feature_vector(reading: dict) -> pd.DataFrame:
    # Fuse one set of readings (already in dataset units) into the ordered feature vector.
    missing = [f for f in FEATURE_ORDER if f not in reading]
    if missing:
        raise ValueError(f"Missing features: {missing}")
    row = {f: float(reading[f]) for f in FEATURE_ORDER}
    return pd.DataFrame([row], columns=FEATURE_ORDER)

display(build_feature_vector(X.iloc[0].to_dict()))

def make_models():
    return {
        "Random Forest": RandomForestClassifier(n_estimators=200, random_state=RANDOM_STATE,
                                                class_weight="balanced", min_samples_leaf=2, n_jobs=-1),
        "Decision Tree": DecisionTreeClassifier(random_state=RANDOM_STATE,
                                                class_weight="balanced", min_samples_leaf=5),
    }

def score(y_true, y_pred):
    tn, fp, fn, tp = confusion_matrix(y_true, y_pred, labels=[0, 1]).ravel()
    return {
        "Accuracy": accuracy_score(y_true, y_pred),
        "Precision": precision_score(y_true, y_pred, zero_division=0),
        "Recall": recall_score(y_true, y_pred, zero_division=0),
        "F1-score": f1_score(y_true, y_pred, zero_division=0),
        "False Alarm Rate": fp / (fp + tn) if (fp + tn) else float("nan"),
        "TN": tn, "FP": fp, "FN": fn, "TP": tp,
    }

def plot_cm(y_true, y_pred, title, path):
    cm = confusion_matrix(y_true, y_pred, labels=[0, 1])
    fig, ax = plt.subplots(figsize=(4, 3.4))
    ax.imshow(cm, cmap="Blues")
    ax.set_title(title, fontsize=10); ax.set_xlabel("Predicted"); ax.set_ylabel("Actual")
    ax.set_xticks([0, 1], ["Normal", "Risk"]); ax.set_yticks([0, 1], ["Normal", "Risk"])
    for (i, j), v in np.ndenumerate(cm):
        ax.text(j, i, str(v), ha="center", va="center", color="black")
    plt.tight_layout(); plt.savefig(path, dpi=150); plt.show()

X_tr, X_te, y_tr, y_te = train_test_split(X, y, test_size=0.20, random_state=RANDOM_STATE, stratify=y)
random_res = {}
for name, m in make_models().items():
    m.fit(X_tr, y_tr)
    pred = m.predict(X_te)
    random_res[name] = score(y_te, pred)
    plot_cm(y_te, pred, f"{name} - random split", f"figures/cm_random_{name.replace(' ', '_')}.png")
random_df = pd.DataFrame(random_res).T
display(random_df.round(4)); random_df.to_csv("results/random_split_results.csv")

cut = int(len(df) * 0.8)
chrono_res = {}
for name, m in make_models().items():
    m.fit(X.iloc[:cut], y.iloc[:cut])
    pred = m.predict(X.iloc[cut:])
    chrono_res[name] = score(y.iloc[cut:], pred)
    plot_cm(y.iloc[cut:], pred, f"{name} - chronological", f"figures/cm_chrono_{name.replace(' ', '_')}.png")
chrono_df = pd.DataFrame(chrono_res).T
display(chrono_df.round(4)); chrono_df.to_csv("results/chronological_results.csv")
print("Share of label=1  train: %.3f | test: %.3f" % (y.iloc[:cut].mean(), y.iloc[cut:].mean()))

oof = {n: np.zeros(len(df), dtype=int) for n in make_models()}
fold_rows = []
for g in np.unique(groups):
    tr, te = groups != g, groups == g
    for name, m in make_models().items():
        m.fit(X[tr], y[tr])
        p = m.predict(X[te])
        oof[name][te] = p
        s_ = score(y[te], p)
        fold_rows.append({"Model": name, "Held-out session": int(g), "Rows": int(te.sum()), "Label=1 share": y[te].mean(),
                          "Accuracy": s_["Accuracy"], "Recall": s_["Recall"],
                          "False Alarm Rate": s_["False Alarm Rate"]})
fold_df = pd.DataFrame(fold_rows)
display(fold_df.round(4)); fold_df.to_csv("results/session_cv_per_fold.csv", index=False)

block_res = {}
for name in oof:
    block_res[name] = score(y, oof[name])
    plot_cm(y, oof[name], f"{name} - session CV (pooled)", f"figures/cm_sessioncv_{name.replace(' ', '_')}.png")
block_df = pd.DataFrame(block_res).T
display(block_df.round(4)); block_df.to_csv("results/session_cv_results.csv")

parts = {"Random split (optimistic)": random_df, "Chronological (stress test)": chrono_df,
         "Leave-one-session-out CV (pooled)": block_df}
metric_cols = ["Accuracy", "Precision", "Recall", "F1-score", "False Alarm Rate"]
comparison = pd.concat({k: v[metric_cols] for k, v in parts.items()}, names=["Evaluation", "Model"])
display(comparison.round(4)); comparison.to_csv("results/comparison_table.csv")

# Selection rule: highest F1 on leave-one-session-out CV (less optimistic than the random split); ties -> lower false alarm rate.
sel = block_df.sort_values(["F1-score", "False Alarm Rate"], ascending=[False, True]).index[0]
print("Selected model (session-CV F1):", sel)

rf_full = make_models()["Random Forest"].fit(X, y)
imp = pd.Series(rf_full.feature_importances_, index=FEATURES).sort_values()
fig, ax = plt.subplots(figsize=(6, 4))
ax.barh(imp.index, imp.values); ax.set_title("Random Forest feature importance")
plt.tight_layout(); plt.savefig("figures/feature_importance.png", dpi=150); plt.show()
imp.sort_values(ascending=False).to_csv("results/feature_importance.csv")

final = {n: m.fit(X, y) for n, m in make_models().items()}
joblib.dump(final["Random Forest"], f"{MODELS_DIR}/my_safe_exit_random_forest.pkl")
joblib.dump(final["Decision Tree"], f"{MODELS_DIR}/my_safe_exit_decision_tree.pkl")
joblib.dump(final[sel],             f"{MODELS_DIR}/my_safe_exit_fire_model.pkl")

metadata = {
    "selected_model": sel,
    "selection_rule": "Highest F1-score on leave-one-session-out cross-validation (ties: lower false alarm rate)",
    "target": TARGET,
    "class_mapping": {"0": "Normal", "1": "Potential Fire Risk (dataset Fire Alarm label)"},
    "feature_names": FEATURE_ORDER,
    "excluded_columns": ID_COLS + [TARGET],
    "sklearn_version": sklearn.__version__,
    "warning": ("Fire Alarm is a dataset label, not independent confirmation of a real fire. "
                "Random split is optimistic; see chronological and session-CV results. "
                "Validate with real prototype readings. Not a certified fire alarm."),
}
joblib.dump(metadata, f"{MODELS_DIR}/my_safe_exit_model_metadata.pkl")
with open(f"{MODELS_DIR}/my_safe_exit_model_metadata.json", "w") as f:
    json.dump(metadata, f, indent=2)
print(json.dumps(metadata, indent=2))

model = joblib.load(f"{MODELS_DIR}/my_safe_exit_fire_model.pkl")
meta = joblib.load(f"{MODELS_DIR}/my_safe_exit_model_metadata.pkl")

def predict_fire_risk(reading: dict) -> dict:
    row = pd.DataFrame([{f: float(reading[f]) for f in meta["feature_names"]}],
                       columns=meta["feature_names"])
    pred = int(model.predict(row)[0])
    prob = float(model.predict_proba(row)[0][1])
    return {"prediction": pred,
            "label": "Potential Fire Risk" if pred == 1 else "Normal",
            "risk_probability": round(prob, 4)}

pos_idx = y[y == 1].index; neg_idx = y[y == 0].index
for idx in [int(neg_idx[len(neg_idx) // 2]), int(pos_idx[len(pos_idx) // 2])]:
    print("Actual:", int(y[idx]), "->", predict_fire_risk(X.loc[idx].to_dict()))


# ---------------- tests ----------------
print("\n===== Running tests =====")
subprocess.run([sys.executable, "-m", "unittest", "discover", "-s", "Tests", "-v"], cwd=ROOT)
print("\nDone. scikit-learn version used:", sklearn.__version__)
