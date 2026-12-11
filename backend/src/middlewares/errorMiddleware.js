// Responde 404 cuando ninguna ruta coincide
const notFound = (req, res, next) => {
  res.status(404).json({ message: 'Ruta no encontrada' });
};

// Manejador global, Express lo reconoce por tener 4 parametros
const errorHandler = (err, req, res, next) => {
  // Va primero porque express.json trae statusCode con mensaje en ingles
  if (err.type === 'entity.parse.failed') {
    return res.status(400).json({ message: 'El cuerpo de la peticion no es JSON valido' });
  }

  // Errores con codigo propio, por ejemplo los lanzados desde controladores
  if (err.statusCode) {
    return res.status(err.statusCode).json({ message: err.message });
  }

  // Falla de validacion del esquema, se devuelve el primer mensaje
  if (err.name === 'ValidationError') {
    const [firstError] = Object.values(err.errors);
    // Con multipart todo llega como texto, un numero invalido da CastError en ingles
    if (firstError.name === 'CastError') {
      return res.status(400).json({ message: `Valor no valido para ${firstError.path}` });
    }
    return res.status(400).json({ message: firstError.message });
  }

  // Errores de multer, siempre se responden como 400 con mensaje en español
  if (err.name === 'MulterError') {
    const messages = {
      LIMIT_FILE_SIZE: 'La imagen no puede superar 2 MB',
      LIMIT_UNEXPECTED_FILE: 'El campo de la imagen debe llamarse image',
    };
    return res.status(400).json({ message: messages[err.code] || 'Error al subir la imagen' });
  }

  console.error(err);
  res.status(500).json({ message: 'Error del servidor' });
};

module.exports = { notFound, errorHandler };
