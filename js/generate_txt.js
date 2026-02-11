// js/generate_txt.js
window.TxtGenerator = {
  async generate(text) {
    const dir = window.FolderOutput.dirHandle;
    const baseName = window.FileSelector.pdfFile.name.replace(/\.pdf$/i, "");
    const filename = `TXT_${baseName}.txt`;

    const handle = await dir.getFileHandle(filename, { create: true });
    const writable = await handle.createWritable();
    await writable.write(text);
    await writable.close();
  }
};
