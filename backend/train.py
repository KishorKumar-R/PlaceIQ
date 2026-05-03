import pandas as pd
import numpy as np
import joblib
from sklearn.model_selection import train_test_split
from sklearn.preprocessing import LabelEncoder
from sklearn.metrics import accuracy_score, classification_report
from xgboost import XGBClassifier

df = pd.read_csv("training_data.csv")

le_course = LabelEncoder()
le_region = LabelEncoder()
le_outcome = LabelEncoder()

df["course_enc"] = le_course.fit_transform(df["course"])
df["region_enc"] = le_region.fit_transform(df["region"])
df["outcome_enc"] = le_outcome.fit_transform(df["placement_outcome"])

features = ["cgpa", "internship_months", "institute_tier", "course_enc", "region_enc", "hiring_index", "backlogs"]
X = df[features]
y = df["outcome_enc"]

X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)

model = XGBClassifier(n_estimators=100, max_depth=4, learning_rate=0.1, random_state=42, eval_metric="mlogloss")
model.fit(X_train, y_train)

y_pred = model.predict(X_test)
acc = accuracy_score(y_test, y_pred)
print(f"✅ Test Accuracy: {acc * 100:.1f}%")
print(classification_report(y_test, y_pred, target_names=le_outcome.classes_))

joblib.dump(model, "model.pkl")
joblib.dump(le_course, "le_course.pkl")
joblib.dump(le_region, "le_region.pkl")
joblib.dump(le_outcome, "le_outcome.pkl")

importances = dict(zip(features, model.feature_importances_))
sorted_imp = sorted(importances.items(), key=lambda x: x[1], reverse=True)
print("\n📊 Feature Importances:")
for feat, imp in sorted_imp:
    print(f"  {feat}: {imp:.3f}")

print("\n✅ Model saved → model.pkl")