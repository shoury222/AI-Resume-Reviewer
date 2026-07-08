import fitz


def extract_text_from_pdf(file_bytes):
    """Extract text from a PDF file."""

    try:
        pdf = fitz.open(stream=file_bytes, filetype="pdf")

        text = ""

        for page in pdf:
            text += page.get_text()

        pdf.close()

        return text

    except Exception as e:
        raise Exception(f"Unable to read PDF: {e}")