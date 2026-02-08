import os
import re
from datetime import datetime, timezone
from dotenv import load_dotenv

load_dotenv()

from fastapi import FastAPI, HTTPException, Header
from fastapi.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
from pydantic import BaseModel, field_validator
from typing import Optional

app = FastAPI(title="SiteBoard API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

MONGO_URL = os.environ.get("MONGO_URL")
DB_NAME = os.environ.get("DB_NAME")
ADMIN_PASSWORD = os.environ.get("ADMIN_PASSWORD", "siteboard2024")

client = AsyncIOMotorClient(MONGO_URL)
db = client[DB_NAME]


class LeadCreate(BaseModel):
    name: str
    company_name: str
    city: str
    whatsapp_number: str

    @field_validator("name")
    @classmethod
    def name_not_empty(cls, v):
        if not v.strip():
            raise ValueError("Name is required")
        return v.strip()

    @field_validator("whatsapp_number")
    @classmethod
    def validate_whatsapp(cls, v):
        cleaned = re.sub(r"[\s\-\+]", "", v)
        if not cleaned.isdigit() or len(cleaned) < 10:
            raise ValueError("Valid WhatsApp number is required")
        return v.strip()


class AdminLogin(BaseModel):
    password: str


@app.get("/api/health")
async def health():
    return {"status": "ok"}


@app.post("/api/leads")
async def create_lead(lead: LeadCreate):
    lead_doc = {
        "name": lead.name,
        "company_name": lead.company_name,
        "city": lead.city,
        "whatsapp_number": lead.whatsapp_number,
        "submitted_at": datetime.now(timezone.utc).isoformat(),
    }
    await db.leads.insert_one(lead_doc)
    return {"success": True, "message": "Thank you! We'll be in touch soon."}


@app.post("/api/admin/login")
async def admin_login(login: AdminLogin):
    if login.password == ADMIN_PASSWORD:
        return {"success": True, "token": "siteboard-admin-token"}
    raise HTTPException(status_code=401, detail="Invalid password")


@app.get("/api/admin/leads")
async def get_leads(authorization: Optional[str] = Header(None)):
    if authorization != "Bearer siteboard-admin-token":
        raise HTTPException(status_code=401, detail="Unauthorized")

    leads = await db.leads.find({}, {"_id": 0}).sort("submitted_at", -1).to_list(1000)
    total = await db.leads.count_documents({})
    return {"leads": leads, "total": total}
