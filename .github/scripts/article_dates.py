"""Read publication and revision dates only from structured data."""
import json, re
from datetime import date

def iso_day(value):
    if not isinstance(value,str) or not re.fullmatch(r'\d{4}-\d{2}-\d{2}(?:T[^\s]+)?', value):
        return ''
    try:
        return date.fromisoformat(value[:10]).isoformat()
    except ValueError:
        return ''

def article_dates(source):
    blocks=re.findall(r'<script\b[^>]*\btype\s*=\s*["\']application/ld\+json["\'][^>]*>(.*?)</script\s*>',source,re.I|re.S)
    objects=[json.loads(block) for block in blocks]
    return tuple(max((iso_day(obj.get(key)) for obj in objects if isinstance(obj,dict)),default='')
                 for key in ('datePublished','dateModified'))

def sitemap_day(published, modified):
    return max(published,modified)
