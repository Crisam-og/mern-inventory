import multer from 'multer';
import path from 'path';
import { fileURLToPath } from 'url';
import { dirname } from 'path';

// // Obtener la ruta absoluta del directorio actual
// const __filename = fileURLToPath(import.meta.url);
// const __dirname = dirname(__filename);

// // Configurar el almacenamiento
// const storage = multer.diskStorage({
//   destination: function (req, file, cb) {
//     // Usar path.join para crear una ruta absoluta
//     const uploadPath = path.join(__dirname, '../uploads');
//     cb(null, uploadPath);
//   },
//   filename: function (req, file, cb) {
//     const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
//     cb(null, file.fieldname + '-' + uniqueSuffix + path.extname(file.originalname));
//   }
// });

// // Validar tipo de archivo
// const fileFilter = (req, file, cb) => {
//   const filetypes = /jpeg|jpg|png|gif/;
//   const mimetype = filetypes.test(file.mimetype);
//   const extname = filetypes.test(path.extname(file.originalname).toLowerCase());

//   if (mimetype && extname) {
//     return cb(null, true);
//   }
//   cb(new Error('Error: El archivo debe ser una imagen válida!'));
// };

// Configuración de multer
export const upload = multer({
  storage: multer.memoryStorage(),
  limits: {
    fileSize: 10 * 1024 * 1024, // 10MB
  }
});

