from fastapi import APIRouter
from pydantic import BaseModel

router = APIRouter()

COUNTRY_COSTS = {
    "USA": 45000,
    "Canada": 25000,
    "UK": 30000,
    "Australia": 28000,
    "Germany": 5000,
    "India": 150000,
}

class LoanRequest(BaseModel):
    annual_income: float
    course: str
    country: str
    duration_years: int = 2

@router.post("/loan-estimate")
def loan_estimate(req: LoanRequest):
    annual_cost = COUNTRY_COSTS.get(req.country, 20000)
    total_cost = annual_cost * req.duration_years

    multiplier = 20 if req.country != "India" else 10
    max_loan = req.annual_income * multiplier / 12
    eligible_amount = min(total_cost, max_loan * 12 * 5)

    rate = 0.08 / 12
    n = 120
    if eligible_amount > 0:
        emi = eligible_amount * rate * (1 + rate)**n / ((1 + rate)**n - 1)
    else:
        emi = 0

    return {
        "total_course_cost": round(total_cost),
        "eligible_loan": round(eligible_amount),
        "emi_per_month": round(emi),
        "interest_rate": "8%",
        "repayment_years": 10,
        "currency": "INR" if req.country == "India" else "USD"
    }