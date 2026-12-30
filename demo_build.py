"""Run the real SiteFirst audit + builder on a FICTIONAL business for the hackathon demo. Nothing is saved or emailed."""
import json
from leadscout.sitefirst import audit, content, sitegen

URL = "https://sitefirst-ai.pages.dev/demo/before/"
PHONE = "+234 800 000 0000"
day = lambda d, o, c: {"open": {"day": d, "hour": o, "minute": 0}, "close": {"day": d, "hour": c, "minute": 0}}
periods = [day(d, 8, 17) for d in range(1, 6)] + [day(6, 9, 14)]

raw = audit.audit_site(URL, PHONE)
html_before = raw.pop("html", "")
lead_like = {"niche": "dentist", "city": "Akure", "rating": 4.8, "reviews": 64}
f = {
    "place_id": "demo-bright-smile-akure", "name": "Bright Smile Dental Clinic", "niche": "dentist",
    "category": "Dental clinic", "city": "Akure", "country": "NG", "country_name": "Nigeria",
    "address": "14 Oba Adesida Road, Akure, Ondo State, Nigeria",
    "postal": {"streetAddress": "14 Oba Adesida Road", "addressLocality": "Akure", "addressRegion": None,
               "postalCode": None, "addressCountry": "NG"},
    "phone": PHONE, "phone_display": "0800 000 0000", "whatsapp": None,
    "maps_url": "https://www.google.com/maps/search/?api=1&query=Oba+Adesida+Road+Akure",
    "lat": 7.2526, "lng": 5.1931, "periods": periods, "hours": sitegen.hours_table(periods),
    "rating": 4.8, "reviews": 64,
    "reviews_raw": [
        {"rating": 5, "full": "The dentist explained everything before the extraction and it did not hurt at all. Very clean clinic."},
        {"rating": 5, "full": "My children are no longer afraid of the dentist. The staff are patient and friendly."},
        {"rating": 5, "full": "Got my teeth whitened here and the result was great. Fair price and no long waiting."},
    ],
    "quotes": [
        {"text": "The dentist explained everything before the extraction and it did not hurt at all.", "name": "Tolu"},
        {"text": "My children are no longer afraid of the dentist. The staff are patient and friendly.", "name": "Bisi"},
        {"text": "Got my teeth whitened here and the result was great. Fair price and no long waiting.", "name": "Emeka"},
    ],
    "email": None, "tz": "Africa/Lagos",
}
findings = audit.findings(raw, lead_like)[:4] + audit.receptionist_findings(f, html_before)
copy = content.write(f)
html, llms = sitegen.build(f, copy, "brightsmiledental-demo")
json.dump({"score": raw["score"], "problems": raw["problems"], "findings": findings[:5], "copy": copy},
          open("/tmp/demo_audit.json", "w"), indent=1, default=str)
open("/tmp/demo_after.html", "w").write(html)
open("/tmp/demo_llms.txt", "w").write(llms)
print("score", raw["score"], "| problems", raw["problems"])
for x in findings[:5]:
    print("-", x.get("issue"), "=>", x.get("fix"))
