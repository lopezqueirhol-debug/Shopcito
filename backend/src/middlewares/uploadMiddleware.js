const multer = require('multer');
const path = require('path');
const fs = require('fs');

// Misma carpeta que sirve app.js en /uploads
const UPLOADS_DIR = path.join(__dirname, '..', '..', 'uploads');
const MAX_UPLOAD_SIZE = 2 * 1024 * 1024;
const ALLOWED_MIME_TYPES = ['image/jpeg', 'image/png', 'image/webp'];

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    // Crea la carpeta si no existe para que multer no falle al guardar
    fs.mkdirSync(UPLOADS_DIR, { recursive: true });
    cb(null, UPLOADS_DIR);
  },
  filename: (req, file, cb) => {
    const ext = path.extname(file.originalname).toLowerCase();
    cb(null, `${Date.now()}-${Math.round(Math.random() * 1e9)}${ext}`);
  },
});

const fileFilter = (req, file, cb) => {
  if (!ALLOWED_MIME_TYPES.includes(file.mimetype)) {
    const error = new Error('Solo se permiten imagenes JPG, PNG o WEBP');
    error.statusCode = 400;
    return cb(error);
  }
  cb(null, true);
};

const upload = multer({ storage, fileFilter, limits: { fileSize: MAX_UPLOAD_SIZE } });

// Borra una imagen de uploads, si ya no existe no es un error
const deleteImage = async (filename) => {
  // Las imagenes del seed son URL externas y no viven en uploads
  if (!filename || /^https?:\/\//i.test(filename)) return;
  try {
    // basename evita salir de la carpeta con rutas como ../
    await fs.promises.unlink(path.join(UPLOADS_DIR, path.basename(filename)));
  } catch (err) {
    if (err.code !== 'ENOENT') throw err;
  }
};

module.exports = { upload, deleteImage };
