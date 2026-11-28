import glob
import os
from reportlab.lib.pagesizes import LETTER
from reportlab.pdfgen import canvas
from reportlab.lib.styles import getSampleStyleSheet
from reportlab.platypus import SimpleDocTemplate, Paragraph, Spacer
from reportlab.lib.enums import TA_JUSTIFY
from reportlab.lib.units import inch

# Gather markdown files in order
order = [
    'PREFACE.md',
    'FOREFRONT.md',
    'CHAPTER_01_THE_VEIL_FOREST.md',
    'CHAPTER_02_THE_CANOPY_HEART.md',
    'CHAPTER_03_THE_MIRROR_SEA.md',
    'CHAPTER_04_THE_DROWNED_CITY.md',
    'CHAPTER_05_THE_CALDERA_FORGE.md',
    'CHAPTER_06_THE_INFINITE_ORRERY.md',
    'CHAPTER_07_THE_LAST_SPECTRUM.md',
    'GLOSSARY.md',
    'APPENDIX.md',
]

base_path = os.path.abspath('docs/novel')
output_path = os.path.join(base_path, 'TYNDALL_NOVEL.pdf')

doc = SimpleDocTemplate(output_path, pagesize=LETTER,
                        rightMargin=inch, leftMargin=inch,
                        topMargin=inch, bottomMargin=inch)

styles = getSampleStyleSheet()
styleN = styles['Normal']
styleN.alignment = TA_JUSTIFY
styleH = styles['Heading1']
styleH.alignment = TA_JUSTIFY

story = []
for fname in order:
    fpath = os.path.join(base_path, fname)
    if not os.path.exists(fpath):
        continue
    with open(fpath, encoding='utf-8') as f:
        text = f.read()
    # Simple split into paragraphs by double newlines
    paragraphs = [p.strip() for p in text.split('\n\n') if p.strip()]
    # Add a heading if file is a chapter or preface
    if fname.startswith('CHAPTER') or fname in ('PREFACE.md','FOREFRONT.md'):
        heading = fname.replace('.md','').replace('_',' ')
        story.append(Paragraph(heading, styleH))
        story.append(Spacer(1,0.2*inch))
    for para in paragraphs:
        story.append(Paragraph(para.replace('\n',' '), styleN))
        story.append(Spacer(1,0.15*inch))
    story.append(Spacer(1,0.3*inch))

# Build PDF
doc.build(story)
print('PDF generated at', output_path)
