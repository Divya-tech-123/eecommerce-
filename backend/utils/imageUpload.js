import fs from 'fs';
import path from 'path';

/**
 * Saves a base64 image to the local uploads directory.
 * @param {string} base64String - The base64 image data string.
 * @returns {string} - The relative URL path of the saved image.
 */
export const saveBase64Image = (base64String) => {
  if (!base64String) {
    throw new Error('No image data provided');
  }

  // Ensure uploads directory exists
  const uploadDir = 'uploads';
  if (!fs.existsSync(uploadDir)) {
    fs.mkdirSync(uploadDir, { recursive: true });
  }

  // Check if it's a valid data URL
  const matches = base64String.match(/^data:image\/([A-Za-z0-9-+]+);base64,(.+)$/);
  
  if (!matches || matches.length !== 3) {
    // If it's already a URL (e.g. unsplash placeholder), return it as is
    if (base64String.startsWith('http://') || base64String.startsWith('https://')) {
      return base64String;
    }
    throw new Error('Invalid image format. Expected a base64 data URL.');
  }

  const imageExtension = matches[1];
  const base64Data = matches[2];
  const buffer = Buffer.from(base64Data, 'base64');

  // Validate extension
  const allowedExtensions = ['jpg', 'jpeg', 'png', 'gif', 'webp', 'svg'];
  if (!allowedExtensions.includes(imageExtension.toLowerCase())) {
    throw new Error('Invalid file type. Only JPG, JPEG, PNG, GIF, SVG, and WEBP images are allowed.');
  }

  // Generate unique filename
  const filename = `img_${Date.now()}_${Math.floor(Math.random() * 10000)}.${imageExtension}`;
  const filepath = path.join(uploadDir, filename);

  fs.writeFileSync(filepath, buffer);

  // Return the relative endpoint route for serving the image
  return `/uploads/${filename}`;
};
