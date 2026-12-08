const mongoose = require('mongoose');
const validator = require('validator');

const urlField = {
  type: String,
  required: true,
  validate: {
    validator: (value) => validator.isURL(value, { protocols: ['http', 'https'], require_protocol: true }),
    message: 'El enlace no es válido',
  },
};

// Obra del Met guardada por un usuario
const artworkSchema = new mongoose.Schema({
  keyword: { type: String, required: true, trim: true },
  objectId: { type: Number, required: true },
  title: { type: String, required: true },
  artist: { type: String, required: true },
  date: { type: String, default: '' },
  image: urlField,
  link: urlField,
  owner: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'user',
    required: true,
    select: false,
  },
}, { versionKey: false, timestamps: { createdAt: true, updatedAt: false } });

// Un usuario no puede guardar la misma obra dos veces
artworkSchema.index({ owner: 1, objectId: 1 }, { unique: true });

module.exports = mongoose.model('artwork', artworkSchema);
