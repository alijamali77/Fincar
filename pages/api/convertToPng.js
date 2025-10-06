import axios from 'axios';
import sharp from 'sharp';

export default async function handler(req, res) {
  const { imageUrl } = req.query;

  console.log("imgae",imageUrl)

//   res.send(imageUrl)

  try {
    // Fetch the WebP image
    const response = await axios.get(imageUrl, { responseType: 'arraybuffer' });

    // Convert the image to PNG
    const pngBuffer = await sharp(response.data).png().toBuffer();

    // Set the correct headers
    res.setHeader('Content-Type', 'image/png');

    // Send the PNG image to the client
    res.send(pngBuffer);
  } catch (error) {
    res.status(404).json({ error: 'An error occurred while converting the image.' });
  }
}
