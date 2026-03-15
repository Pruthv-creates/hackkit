from pydantic import BaseModel
from typing import List, Optional, Dict, Any
from datetime import datetime

class PageData(BaseModel):
    url: str
    title: str
    text: str
    links: List[str] = []
    timestamp: str = datetime.utcnow().isoformat()
    metadata: Optional[Dict[str, Any]] = None

class ScrapeRequest(BaseModel):
    url: str
    depth: int = 1
    type: str = "generic"

class ScrapeResponse(BaseModel):
    pages_scraped: int
    data: List[PageData]
    status: str = "success"
