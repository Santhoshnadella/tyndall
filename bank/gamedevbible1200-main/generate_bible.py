import os
import json
import glob
from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import getSampleStyleSheet, ParagraphStyle
from reportlab.platypus import SimpleDocTemplate, Paragraph, Spacer, PageBreak
from reportlab.lib import colors

def load_terms_data(data_dir):
    """Loads all JSON files from the data directory and combines them."""
    all_terms = []
    json_files = sorted(glob.glob(os.path.join(data_dir, "*.json")))
    for file_path in json_files:
        with open(file_path, "r", encoding="utf-8") as f:
            data = json.load(f)
            if isinstance(data, list):
                all_terms.extend(data)
    return all_terms

def create_pdf(output_filename, terms_data):
    doc = SimpleDocTemplate(
        output_filename,
        pagesize=A4,
        rightMargin=50,
        leftMargin=50,
        topMargin=50,
        bottomMargin=50
    )

    styles = getSampleStyleSheet()
    
    # Custom styles
    title_style = ParagraphStyle(
        'TitleStyle',
        parent=styles['Title'],
        fontName='Helvetica-Bold',
        fontSize=28,
        spaceAfter=30,
        textColor=colors.HexColor("#2C3E50")
    )
    
    term_title_style = ParagraphStyle(
        'TermTitleStyle',
        parent=styles['Heading1'],
        fontName='Helvetica-Bold',
        fontSize=20,
        spaceAfter=15,
        textColor=colors.HexColor("#E74C3C")
    )
    
    category_style = ParagraphStyle(
        'CategoryStyle',
        parent=styles['Normal'],
        fontName='Helvetica-Oblique',
        fontSize=12,
        spaceAfter=15,
        textColor=colors.gray
    )
    
    section_heading_style = ParagraphStyle(
        'SectionHeadingStyle',
        parent=styles['Heading2'],
        fontName='Helvetica-Bold',
        fontSize=14,
        spaceAfter=5,
        spaceBefore=10,
        textColor=colors.HexColor("#34495E")
    )
    
    body_style = ParagraphStyle(
        'BodyStyle',
        parent=styles['Normal'],
        fontName='Helvetica',
        fontSize=11,
        leading=15,
        spaceAfter=10
    )

    story = []
    
    # Title Page
    story.append(Spacer(1, 150))
    story.append(Paragraph("Game Engine Terminology Bible", title_style))
    story.append(Paragraph("A comprehensive guide to game development concepts, terminology, and architecture.", body_style))
    story.append(PageBreak())

    # Build Terms
    sections_order = [
        "What it means",
        "Why it exists",
        "How it works conceptually",
        "Where you actually see it",
        "A real-world/game example",
        "How developers use the term colloquially",
        "How it connects to other terms",
        "Whether it matters to Predictive Game Loading"
    ]

    for item in terms_data:
        term = item.get("term", "Unknown Term")
        category = item.get("category", "")
        sections = item.get("sections", {})

        story.append(Paragraph(term, term_title_style))
        if category:
            story.append(Paragraph(f"Category: {category}", category_style))

        for sec_title in sections_order:
            content = sections.get(sec_title)
            if content:
                story.append(Paragraph(sec_title, section_heading_style))
                # Handle basic markdown-like bolding for reportlab using <b> tags if needed
                content_html = content.replace("\n", "<br/>")
                story.append(Paragraph(content_html, body_style))
        
        story.append(PageBreak())

    print(f"Building PDF with {len(terms_data)} terms...")
    doc.build(story)
    print(f"Successfully generated: {output_filename}")

if __name__ == "__main__":
    DATA_DIR = "terms_data"
    OUTPUT_PDF = "Bible.pdf"
    
    if not os.path.exists(DATA_DIR):
        os.makedirs(DATA_DIR)
        print(f"Created '{DATA_DIR}' directory. Please add JSON files there.")
    else:
        terms = load_terms_data(DATA_DIR)
        if not terms:
            print(f"No terms found in JSON files inside '{DATA_DIR}'. Please add some.")
        else:
            create_pdf(OUTPUT_PDF, terms)
