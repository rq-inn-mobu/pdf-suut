// extract_pdf.js
window.PDFExtractor = {
  async extract(file) {
    const buffer = await file.arrayBuffer();
    const pdf = await pdfjsLib.getDocument({ data: buffer }).promise;

    let text = "";

    for (let i = 1; i <= pdf.numPages; i++) {
      const page = await pdf.getPage(i);
      const content = await page.getTextContent();
      const line = content.items.map(item => item.str).join(" ");
      text += line + "\n";
    }

    return text;
  }
};
