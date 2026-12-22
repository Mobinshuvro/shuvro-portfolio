#!/usr/bin/env python3
"""Public CV (no phone, no home address, no certificate numbers)."""
import pathlib
from reportlab.lib.pagesizes import A4
from reportlab.pdfgen import canvas
from reportlab.lib.colors import HexColor
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont

ROOT = pathlib.Path(__file__).resolve().parent.parent
pdfmetrics.registerFont(TTFont("B", "/tmp/fonts/bg600.ttf"))
pdfmetrics.registerFont(TTFont("R", "/tmp/fonts/bg400.ttf"))
pdfmetrics.registerFont(TTFont("I", "/tmp/fonts/is-it.ttf"))
BR, INK, MUT = HexColor("#D91B5C"), HexColor("#1B1420"), HexColor("#6B6170")
SDG = ["#E5243B","#DDA63A","#4C9F38","#C5192D","#FF3A21","#26BDE2","#FCC30B","#A21942","#FD6925","#DD1367","#FD9D24","#BF8B2E","#3F7E44","#0A97D9","#56C02B","#00689D","#19486A"]
W, H = A4; M = 44
c = canvas.Canvas(str(ROOT / "resume.pdf"), pagesize=A4)
c.setTitle("CV - Abu Tauhid Md. Mobin Shuvro"); c.setAuthor("Abu Tauhid Md. Mobin Shuvro")
seg = W / 17
for i, col in enumerate(SDG): c.setFillColor(HexColor(col)); c.rect(i * seg, H - 6, seg + 1, 6, stroke=0, fill=1)
y = H - 52
c.setFillColor(INK); c.setFont("B", 22); c.drawString(M, y, "Abu Tauhid Md. Mobin Shuvro")
y -= 18; c.setFillColor(BR); c.setFont("I", 14); c.drawString(M, y, "Founder & CEO, Electro Tech Inc  ·  Rotaractor  ·  CSCA  ·  IELTS Instructor")
y -= 15; c.setFillColor(MUT); c.setFont("R", 9)
c.drawString(M, y, "atm.mobinshuvro@gmail.com  ·  mobinshuvro.com  ·  linkedin.com/in/abu-tauhid-md-mobin-shuvro  ·  Dhaka, Bangladesh")

def wrap(text, font, size, maxw):
    out, cur = [], ""
    for w in text.split():
        t = (cur + " " + w).strip()
        if pdfmetrics.stringWidth(t, font, size) <= maxw: cur = t
        else: out.append(cur); cur = w
    out.append(cur); return out

def head(t):
    global y
    y -= 18; c.setFillColor(BR); c.setFont("B", 10.5); c.drawString(M, y, t.upper())
    c.setStrokeColor(HexColor("#EFE4E8")); c.line(M + pdfmetrics.stringWidth(t.upper(), "B", 10.5) + 8, y + 3, W - M, y + 3); y -= 4

def para(t, size=9.2, font="R", color=INK, indent=0, lead=12.2):
    global y
    c.setFillColor(color); c.setFont(font, size)
    for ln in wrap(t, font, size, W - 2 * M - indent): y -= lead; c.drawString(M + indent, y, ln)

def item(title, right, sub=None, pts=()):
    global y
    y -= 13; c.setFillColor(INK); c.setFont("B", 10); c.drawString(M, y, title)
    c.setFillColor(MUT); c.setFont("R", 9); c.drawRightString(W - M, y, right)
    if sub: para(sub, 9, "I", BR, lead=12)
    for p in pts: para("•  " + p, indent=8)

head("Summary")
para("Marketing graduate and founder, skilled in B2B sales, brand strategy, supply chain, sourcing and procurement, and 3D CAD in Rhino and AutoCAD. Founder of an electrical and electronics supply company, LPS CAD designer and e-GP tenderer. Seven years in Rotaract, including club President 2023-24.")
head("Experience")
item("IELTS Instructor", "Sept 2026 - Present", "A2 English Academy", ["Teaches IELTS Listening and Reading; evaluates performance and gives feedback to raise band scores."])
item("Owner & CEO", "Aug 2024 - Present", "Electro Tech Inc", ["Founded an electrical and electronics supply company in Mirpur, Dhaka: stabilizers, UPS, IPS, substation equipment, switchgear, LPS, generators.", "Leads a team of 10 technical personnel; runs B2B sales, sourcing, procurement and RMG projects (CAD, LPS, wiring)."])
item("Co-Founder", "Jul 2024 - Present", "EduVerse Insights (remote)", ["Co-founded a learning website helping students worldwide understand subjects better and progress in their careers."])
item("Sales & Marketing Executive", "May 2022 - Jul 2024", "Square Electronics Inc", ["Designed LPS CAD drawings to NFPA 780 for corporate clients incl. Debonair Ltd.; worked on e-GP tenders (CPTU e-GP training by Dohatec)."])
head("Education")
item("BBA, Major in Marketing", "2026", "Bangladesh University of Business and Technology (BUBT)")
item("Certified Supply Chain Analyst (CSCA)", "2025", "International Supply Chain Education Alliance (ISCEA)")
item("HSC, Commerce", "2021", "Dhaka Commerce College")
item("SSC, Commerce", "2019", "Monipur High School and College")
head("Leadership")
for t, r in [("Public Image Chair, Rotaract Club of Dhaka Dynamic", "2026 - 2027"), ("Rotaract Learning & Reference, Rotaract Club of Dhaka Dynamic", "2025 - 2026"), ("IPP & Membership Chair, Rotaract Club of Dhaka Dynamic", "2024 - 2025"),
             ("President, Rotaract Club of Dhaka Dynamic", "2023 - 2024"), ("Cultural Committee Member, Rotaract District 3281", "2022 - 2023"),
             ("Club Service Director, Rotaract Club of Dhaka Commerce College", "2019"), ("Charter Member, Rotaract Club of Dhaka Dynamic", "2021"), ("Co-ordinator, Rotasia Bangladesh 2023", "2023")]:
    item(t, r)
para("Also: Member, Leo Club of Dhaka Greenbay and BUBT Business Club. Campus Ambassador, International MUN (BSRS). 50+ community and international projects.", color=MUT)
head("Awards & Achievements")
para("RYLA Best Camper (RI District 3281) · Best Promising Rotaractor (Rotaract Conference Delight) · Dynamic Achiever (RAC Dhaka Dynamic) · Scholarship Winner, ISCEA Global Case Competition 2025 · Aspire Leaders Program ALP'26, Harvard Business School · 3rd Place, Ad-Making Competition (BUBT)")
head("Certifications & Research")
para("e-GP Registered Tenderer (BPPA) · Research Foundations to Quality Publication (BUBT-TAFE) · IELTS Band 7.5 · Article: The Efficacy of AI-Based Content Marketing: Exploring the Correlations Between AI Personalization, Consumer Engagement and Cultural Relevance (ResearchGate)")
head("Skills")
para("Growth: brand strategy, market research, data analytics, B2B lead gen, cold outreach  ·  CAD: Rhino 3D, AutoCAD, LPS design (NFPA 780)  ·  Tools: Salesforce, Apollo.io, LinkedIn Sales Navigator, Illustrator, Photoshop, Canva, AI tools  ·  Languages: Bangla (native), English (fluent, IELTS 7.5)")
c.save(); print("resume y-left:", round(y))
