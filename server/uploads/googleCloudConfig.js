import { Storage } from '@google-cloud/storage';
import { format } from 'util';
import path from 'path';

const storage = new Storage({
  keyFilename: path.join(process.cwd(), 'credentials.json'),
  projectId: '103690047975539816344'
});

const bucket = storage.bucket('mern-project');

export const uploadImage = (file) => {
  return new Promise((resolve, reject) => {
    if (!file) {
      reject('No image file provided');
      return;
    }

    const blob = bucket.file(`products/${Date.now()}-${file.originalname}`);
    const blobStream = blob.createWriteStream({
      resumable: false,
      gzip: true,
      metadata: {
        contentType: file.mimetype,
      },
    });

    blobStream.on('error', (error) => {
      reject(`Unable to upload image, something went wrong: ${error.message}`);
    });

    blobStream.on('finish', () => {
      const publicUrl = format(
        `https://storage.googleapis.com/${bucket.name}/${blob.name}`
      );
      resolve(publicUrl);
    });

    blobStream.end(file.buffer);
  });
};
export const deleteImage = async (imageUrl) => {
  try {
    // Log para verificar la URL completa de la imagen
    console.log('Attempting to delete image with URL:', imageUrl);

    // Extraer el nombre del archivo de la URL
    const fileName = imageUrl.split(`https://storage.googleapis.com/${bucket.name}/`)[1];
    
    // Log para verificar el nombre del archivo
    console.log('Extracted file name:', fileName);

    // Verificar si el archivo existe antes de intentar eliminarlo
    const [exists] = await storage
      .bucket(bucket.name)
      .file(fileName)
      .exists();

    if (!exists) {
      console.warn('Imagen no existe en el bucket');
      return false;
    }

    // Eliminar el archivo
    await storage
      .bucket(bucket.name)
      .file(fileName)
      .delete();

    console.log('Imagen eliminada exitosamente');
    return true;
  } catch (error) {
    // Manejar el caso de que el archivo no exista
    if (error.code === 404) {
      console.warn('Imagen no encontrada para eliminar');
      return false;
    }
    
    console.error('Error deleting from Google Cloud Storage:', error);
    console.error('Error details:', error.message);
    console.error('Error code:', error.code);
    throw error;
  }
};