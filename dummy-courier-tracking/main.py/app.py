
from fastapi import FastAPI

app = FastAPI(title="Dummy Courier Tracking API")

shipments = {
    "TRK123456789": {
        "tracking_id": "TRK123456789",
        "status": "In Transit",
        "current_location": "Hyderabad",
        "expected_delivery": "2026-11-20"
    },
    "TRK987654321": {
        "tracking_id": "TRK987654321",
        "status": "Out for Delivery",
        "current_location": "Bengaluru",
        "expected_delivery": "2026-11-17"
    }
}

@app.get("/")
def home():
    return {"message": "Courier Tracking API is running"}

@app.get("/api/track/{tracking_id}")
def track_shipment(tracking_id: str):
    if tracking_id not in shipments:
        return {
            "status": "error",
            "message": "Tracking ID not found"
        }

    return {
        "status": "success",
        "data": shipments[tracking_id]
    }
