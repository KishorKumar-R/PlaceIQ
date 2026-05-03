import pandas as pd
import numpy as np

np.random.seed(42)
n = 300

institutes = ["IIT", "NIT", "State University", "Private College", "Deemed University"]
institute_tier = {"IIT": 1, "NIT": 2, "State University": 3, "Private College": 4, "Deemed University": 3}
courses = ["B.Tech CS", "B.Tech ECE", "MBA", "BCA", "MCA"]
regions = ["Metro", "Tier-2", "Tier-3"]

data = []
for _ in range(n):
    institute = np.random.choice(institutes, p=[0.1, 0.2, 0.3, 0.3, 0.1])
    tier = institute_tier[institute]
    cgpa = round(np.random.normal(7.2 - (tier - 1) * 0.3, 0.8), 2)
    cgpa = max(4.0, min(10.0, cgpa))
    internship_months = np.random.choice([0, 1, 2, 3, 6], p=[0.2, 0.15, 0.25, 0.25, 0.15])
    course = np.random.choice(courses)
    region = np.random.choice(regions, p=[0.4, 0.35, 0.25])
    hiring_index = round(np.random.uniform(0.3, 1.0), 2)
    backlogs = np.random.choice([0, 1, 2, 3], p=[0.6, 0.2, 0.15, 0.05])

    score = (
        (cgpa / 10) * 30
        + (internship_months / 6) * 25
        + ((5 - tier) / 4) * 20
        + hiring_index * 15
        + (1 if region == "Metro" else 0.5 if region == "Tier-2" else 0.2) * 10
        - backlogs * 5
    )

    if score >= 60:
        outcome = "placed_3m"
    elif score >= 45:
        outcome = "placed_6m"
    elif score >= 30:
        outcome = "placed_12m"
    else:
        outcome = "at_risk"

    if outcome == "placed_3m":
        salary = round(np.random.uniform(600000, 1800000), -4)
    elif outcome == "placed_6m":
        salary = round(np.random.uniform(400000, 900000), -4)
    elif outcome == "placed_12m":
        salary = round(np.random.uniform(300000, 600000), -4)
    else:
        salary = round(np.random.uniform(200000, 400000), -4)

    data.append({
        "cgpa": cgpa,
        "internship_months": internship_months,
        "institute_tier": tier,
        "course": course,
        "region": region,
        "hiring_index": hiring_index,
        "backlogs": backlogs,
        "placement_outcome": outcome,
        "expected_salary": salary
    })

df = pd.DataFrame(data)
df.to_csv("training_data.csv", index=False)
print(f"✅ Dataset created: {len(df)} rows → training_data.csv")
print(df["placement_outcome"].value_counts())