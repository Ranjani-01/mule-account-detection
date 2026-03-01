from datetime import datetime
from typing import Optional

import numpy as np
from fastapi import FastAPI
from pydantic import BaseModel


class TransactionPayload(BaseModel):
    from_account: str
    to_account: str
    amount: float
    channel: str
    device_id: Optional[str] = None
    ip_address: Optional[str] = None
    country: Optional[str] = None
    timestamp: str
    recentFromAccount: Optional[int] = 0
    recentToAccount: Optional[int] = 0


class ScoreResponse(BaseModel):
    riskScore: float
    muleProbability: float
    clusterId: str
    confidence: float


app = FastAPI(title="Mule Risk ML Service", version="0.1.0")


@app.get("/health")
def health():
    return {"status": "ok", "service": "ml-risk", "time": datetime.utcnow().isoformat()}


@app.post("/ml/score", response_model=ScoreResponse)
def score(tx: TransactionPayload):
    """
    Lightweight heuristic "ML" scoring.
    In a real system this would call a trained GNN / ML model.
    """
    base = 10.0

    # Amount contribution (log scaled)
    amt = max(float(tx.amount), 0.0)
    amount_weight = min(np.log1p(amt) * 5.0, 45.0)

    # Velocity
    recent = float((tx.recentFromAccount or 0) + (tx.recentToAccount or 0))
    velocity_weight = min(recent * 8.0, 30.0)

    # Channel risk
    channel_map = {
        "ATM": 12.0,
        "UPI": 8.0,
        "WEB": 5.0,
        "APP": 6.0,
    }
    channel_weight = channel_map.get(tx.channel.upper(), 4.0)

    # Geography risk (toy example)
    high_risk_countries = {"RU", "CN", "IR"}
    geo_weight = 15.0 if (tx.country or "").upper() in high_risk_countries else 3.0

    score_val = base + amount_weight + velocity_weight + channel_weight + geo_weight
    score_val = float(max(0.0, min(100.0, score_val)))

    mule_prob = round((score_val / 100.0) * 0.95, 3)

    cluster_id = f"CL-{(tx.from_account or 'XXXX')[:4]}-{(tx.to_account or 'YYYY')[:4]}"

    confidence = round(0.7 + (score_val / 100.0) * 0.25, 3)

    return ScoreResponse(
        riskScore=score_val,
        muleProbability=mule_prob,
        clusterId=cluster_id,
        confidence=confidence,
    )

