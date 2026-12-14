const MAX_LOGO_WIDTH = 360;
const MAX_LOGO_HEIGHT = 140;
const MAX_DATA_URL_LENGTH = 110000;

export async function processCompanyLogoFile(file: File): Promise<string> {
  if (!file.type.startsWith('image/')) {
    throw new Error('Please select an image file (PNG, JPG, WebP, or SVG).');
  }

  const rawDataUrl = await new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        resolve(reader.result);
      } else {
        reject(new Error('Could not read the selected image file.'));
      }
    };
    reader.onerror = () => reject(new Error('Failed to read the selected image file.'));
    reader.readAsDataURL(file);
  });

  const img = await new Promise<HTMLImageElement>((resolve, reject) => {
    const image = new Image();
    image.onload = () => resolve(image);
    image.onerror = () => reject(new Error('Unsupported or corrupted image file.'));
    image.src = rawDataUrl;
  });

  const naturalW = img.naturalWidth || MAX_LOGO_WIDTH;
  const naturalH = img.naturalHeight || MAX_LOGO_HEIGHT;
  const scale = Math.min(1, MAX_LOGO_WIDTH / naturalW, MAX_LOGO_HEIGHT / naturalH);
  const targetW = Math.max(1, Math.round(naturalW * scale));
  const targetH = Math.max(1, Math.round(naturalH * scale));

  const canvas = document.createElement('canvas');
  canvas.width = targetW;
  canvas.height = targetH;
  const ctx = canvas.getContext('2d');
  if (!ctx) {
    throw new Error('Browser canvas is unavailable for image processing.');
  }

  ctx.clearRect(0, 0, targetW, targetH);
  ctx.drawImage(img, 0, 0, targetW, targetH);

  const pngUrl = canvas.toDataURL('image/png');
  if (pngUrl.length <= MAX_DATA_URL_LENGTH) {
    return pngUrl;
  }

  const webpUrl = canvas.toDataURL('image/webp', 0.86);
  if (webpUrl.length <= MAX_DATA_URL_LENGTH) {
    return webpUrl;
  }

  const smallScale = Math.min(1, 240 / naturalW, 96 / naturalH);
  canvas.width = Math.max(1, Math.round(naturalW * smallScale));
  canvas.height = Math.max(1, Math.round(naturalH * smallScale));
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.drawImage(img, 0, 0, canvas.width, canvas.height);

  return canvas.toDataURL('image/webp', 0.8);
}
