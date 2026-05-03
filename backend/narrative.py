def generate_narrative(cgpa, internship_months, institute_tier, hiring_index, backlogs, outcome, risk_score):
    tier_label = {1: "Tier-1 (IIT)", 2: "Tier-2 (NIT)", 3: "Tier-3", 4: "Tier-4"}.get(institute_tier, "Tier-3")

    if risk_score >= 75:
        risk_level = "LOW RISK"
        risk_emoji = "🟢"
    elif risk_score >= 50:
        risk_level = "MODERATE RISK"
        risk_emoji = "🟡"
    elif risk_score >= 30:
        risk_level = "HIGH RISK"
        risk_emoji = "🔴"
    else:
        risk_level = "VERY HIGH RISK"
        risk_emoji = "🔴"

    strengths = []
    concerns = []
    actions = []

    if cgpa >= 8.0:
        strengths.append(f"strong academic record (CGPA {cgpa})")
    elif cgpa >= 7.0:
        strengths.append(f"decent academic performance (CGPA {cgpa})")
    else:
        concerns.append(f"low CGPA of {cgpa} — below industry benchmark of 7.0")
        actions.append("Focus on final-semester scores to bring CGPA above 7.0")

    if internship_months >= 3:
        strengths.append(f"{internship_months} months of internship experience")
    elif internship_months >= 1:
        strengths.append(f"some internship exposure ({internship_months} month)")
    else:
        concerns.append("no internship experience — a major red flag for recruiters")
        actions.append("Apply for any internship immediately — even a 1-month project counts")

    if institute_tier <= 2:
        strengths.append(f"premium institute ({tier_label}) with strong recruiter network")
    elif institute_tier == 3:
        actions.append("Compensate for institute tier by building a strong project portfolio")
    else:
        concerns.append(f"institute tier ({tier_label}) may limit campus placement options")
        actions.append("Target off-campus drives and build LinkedIn presence actively")

    if hiring_index >= 0.7:
        strengths.append("favorable hiring market conditions")
    elif hiring_index <= 0.4:
        concerns.append("current hiring market is weak — expect longer job search")
        actions.append("Broaden job search to adjacent roles and geographies")

    if backlogs > 0:
        concerns.append(f"{backlogs} active backlog(s) — many companies screen these out automatically")
        actions.append("Clear all backlogs before campus drives begin")

    if not actions:
        actions.append("Maintain current academic and internship trajectory")
        actions.append("Start applying to companies 3 months before graduation")

    strength_text = ", ".join(strengths) if strengths else "limited differentiators found"
    concern_text = "; ".join(concerns) if concerns else "no major red flags identified"

    narrative = (
        f"{risk_emoji} PLACEMENT RISK ASSESSMENT: {risk_level}\n\n"
        f"This candidate shows {strength_text}. "
        f"Key concerns: {concern_text}. "
        f"Based on PlaceIQ's model trained on 300 students across 8 institutes, "
        f"the predicted placement outcome is '{outcome.replace('_', ' ').upper()}' "
        f"with a placement probability score of {risk_score}/100."
    )

    return {
        "risk_level": risk_level,
        "narrative": narrative,
        "strengths": strengths,
        "concerns": concerns,
        "recommended_actions": actions
    }