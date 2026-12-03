/* Export the selected artwork only, never its CSS preview surface. */
window.FrontierPng = (() => {
  'use strict';
  function crop(edition, image) {
    const width = image.naturalWidth, height = image.naturalHeight;
    if (!width || !height) throw new Error('The artwork has not loaded.');
    if (edition.exportImage || edition.png || edition.preview) return { x: 0, y: 0, width, height };
    const { columns, rows, column, row } = edition;
    if (![columns, rows, column, row].every(Number.isInteger) || columns < 1 || rows < 1 || column < 0 || row < 0 || column >= columns || row >= rows || width % columns || height % rows) {
      throw new Error('This artwork has invalid export coordinates.');
    }
    return { x: column * width / columns, y: row * height / rows, width: width / columns, height: height / rows };
  }
  function filename(edition) {
    return (edition.filename ? edition.filename.replace(/\.[^.]+$/, '') : edition.id).replace(/[^a-zA-Z0-9_-]/g, '-') + '.png';
  }
  async function prepare(edition) {
    const url = new URL(edition.exportImage || edition.png || edition.preview || edition.atlas, document.baseURI);
    if (url.origin !== location.origin) throw new Error('The export image must be hosted with the gallery.');
    const image = new Image();
    image.decoding = 'async';
    await new Promise((resolve, reject) => {
      image.onload = resolve;
      image.onerror = () => reject(new Error('The artwork could not load. Please try again.'));
      image.src = url.href;
    });
    const rect = crop(edition, image);
    // Keep the original print-resolution bytes and DPI metadata when available.
    if (edition.png && !edition.exportImage) {
      const response = await fetch(url.href);
      if (!response.ok) throw new Error('The PNG could not download. Please try again.');
      const blob = await response.blob();
      return { blob, filename: filename(edition), width: rect.width, height: rect.height };
    }
    const canvas = document.createElement('canvas');
    canvas.width = rect.width;
    canvas.height = rect.height;
    const context = canvas.getContext('2d', { alpha: true });
    if (!context) throw new Error('PNG export is unavailable in this browser.');
    context.drawImage(image, rect.x, rect.y, rect.width, rect.height, 0, 0, rect.width, rect.height);
    const blob = await new Promise((resolve, reject) => canvas.toBlob(value => value ? resolve(value) : reject(new Error('PNG export failed. Please try again.')), 'image/png'));
    return { blob, filename: filename(edition), width: rect.width, height: rect.height };
  }
  return { crop, filename, prepare };
})();
