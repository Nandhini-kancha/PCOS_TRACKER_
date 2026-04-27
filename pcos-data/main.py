import pandas as pd
from sklearn.model_selection import train_test_split
from sklearn.ensemble import RandomForestClassifier
from sklearn.metrics import recall_score
import joblib

# Load data
df = pd.read_csv("pcos_data.csv")

# Drop useless columns
df = df.drop(["Sl. No", "Patient File No."], axis=1)

# 🔥 Step 1: Clean column names (critical)
df.columns = df.columns.str.strip()

# 🔥 Step 2: Rename to clean format
df.rename(columns={
    "Age (yrs)": "age",
    "BMI": "bmi",
    "Cycle length(days)": "cycle_length",
    "Weight gain(Y/N)": "weight_gain",
    "hair growth(Y/N)": "hair_growth",
    "Skin darkening (Y/N)": "skin_darkening",
    "Hair loss(Y/N)": "hair_loss",
    "Pimples(Y/N)": "pimples",
    "Fast food (Y/N)": "fast_food",
    "Reg.Exercise(Y/N)": "exercise",
    "PCOS (Y/N)": "pcos"
}, inplace=True)

# Features & target
features = [
    "age", "bmi", "cycle_length", "weight_gain",
    "hair_growth", "skin_darkening", "hair_loss",
    "pimples", "fast_food", "exercise"
]

X = df[features]
y = df["pcos"]

print(y.value_counts())

# Train-test split
X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.2, random_state=42
)

# Train model
model = RandomForestClassifier()
model.fit(X_train, y_train)

# Evaluate
predictions = model.predict(X_test)
recall = recall_score(y_test, predictions)
print("Recall:", recall)

# Save model
joblib.dump(model, "pcos_model.pkl")

# 🔥 Test with clean input (matches API now)
new_data = pd.DataFrame([{
    "age": 26,
    "bmi": 29,
    "cycle_length": 6,
    "weight_gain": 1,
    "hair_growth": 1,
    "skin_darkening": 0,
    "hair_loss": 1,
    "pimples": 1,
    "fast_food": 1,
    "exercise": 0
}])

result = model.predict(new_data)
print("Prediction:", result)