from fastapi import APIRouter
from pydantic import BaseModel

router = APIRouter()

class AdmissionRequest(BaseModel):
    gpa: float          # out of 10
    gre: int            # out of 340
    work_exp: int       # years
    publications: int = 0
    target_country: str = "USA"

UNIVERSITIES = {
    "USA": [
        {"name": "MIT", "min_gpa": 9.0, "min_gre": 330},
        {"name": "Stanford", "min_gpa": 8.8, "min_gre": 325},
        {"name": "Carnegie Mellon", "min_gpa": 8.5, "min_gre": 320},
        {"name": "University of Michigan", "min_gpa": 8.0, "min_gre": 315},
        {"name": "Arizona State University", "min_gpa": 7.0, "min_gre": 300},
    ],
    "Canada": [
        {"name": "University of Toronto", "min_gpa": 8.5, "min_gre": 315},
        {"name": "UBC", "min_gpa": 8.2, "min_gre": 310},
        {"name": "McGill", "min_gpa": 8.0, "min_gre": 308},
        {"name": "University of Waterloo", "min_gpa": 7.8, "min_gre": 305},
    ],
    "UK": [
        {"name": "Oxford", "min_gpa": 9.2, "min_gre": 330},
        {"name": "Imperial College", "min_gpa": 8.5, "min_gre": 318},
        {"name": "University of Edinburgh", "min_gpa": 8.0, "min_gre": 308},
    ],
}

@router.post("/admission-predict")
def admission_predict(req: AdmissionRequest):
    # Base score
    gpa_score = (req.gpa / 10) * 40
    gre_score = (req.gre / 340) * 35
    exp_score = min(req.work_exp * 3, 15)
    pub_score = min(req.publications * 5, 10)
    base_prob = gpa_score + gre_score + exp_score + pub_score

    universities = UNIVERSITIES.get(req.target_country, UNIVERSITIES["USA"])
    matches = []
    for u in universities:
        penalty = 0
        if req.gpa < u["min_gpa"]: penalty += (u["min_gpa"] - req.gpa) * 10
        if req.gre < u["min_gre"]: penalty += (u["min_gre"] - req.gre) * 0.5
        prob = max(5, min(95, round(base_prob - penalty)))
        matches.append({"university": u["name"], "probability": prob})

    matches.sort(key=lambda x: x["probability"], reverse=True)

    return {
        "overall_score": round(base_prob),
        "matches": matches,
        "profile_strength": "Strong" if base_prob >= 75 else "Average" if base_prob >= 50 else "Needs Improvement"
    }