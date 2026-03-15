import requests
from bs4 import BeautifulSoup
from typing import Optional
from models.page_data import PageData
from utils.html_cleaner import clean_html
from utils.link_extractor import extract_internal_links

class GenericScraper:
    def __init__(self, timeout: int = 10):
        self.timeout = timeout
        self.headers = {
            'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36'
        }

    def scrape(self, url: str) -> Optional[PageData]:
        """
        Scrapes a general website for title, content, and links.
        """
        try:
            print(f"Scraping generic: {url}")
            response = requests.get(url, headers=self.headers, timeout=self.timeout)
            response.raise_for_status()
            
            html = response.text
            soup = BeautifulSoup(html, 'lxml')
            
            title = soup.title.string if soup.title else "No Title"
            cleaned_text = clean_html(html)
            links = extract_internal_links(url, html)
            
            return PageData(
                url=url,
                title=title,
                text=cleaned_text,
                links=links
            )
        except Exception as e:
            print(f"Error scraping {url}: {str(e)}")
            return None
