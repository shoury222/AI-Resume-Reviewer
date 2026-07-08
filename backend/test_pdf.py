import fitz

pdf = fitz.open(r"C:\Users\shour\Downloads\Community Connect - Detailed Day-by-Day Journey (1).pdf")

print("Pages:", len(pdf))

for page in pdf:
    print(page.get_text())

pdf.close()