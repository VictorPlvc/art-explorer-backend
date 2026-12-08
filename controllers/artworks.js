const Artwork = require('../models/artwork');
const NotFoundError = require('../errors/NotFoundError');
const ForbiddenError = require('../errors/ForbiddenError');
const { CREATED, MESSAGES } = require('../utils/constants');

module.exports.getSavedArtworks = (req, res, next) => {
  Artwork.find({ owner: req.user._id })
    .sort({ createdAt: -1 })
    .then((artworks) => res.send(artworks))
    .catch(next);
};

module.exports.saveArtwork = (req, res, next) => {
  const {
    keyword, objectId, title, artist, date, image, link,
  } = req.body;

  Artwork.create({
    keyword, objectId, title, artist, date, image, link, owner: req.user._id,
  })
    .then((artwork) => {
      // La respuesta no incluye owner, igual que en las consultas
      const savedArtwork = artwork.toObject();
      delete savedArtwork.owner;
      res.status(CREATED).send(savedArtwork);
    })
    .catch(next);
};

module.exports.deleteArtwork = (req, res, next) => {
  Artwork.findById(req.params.artworkId).select('+owner')
    .orFail(() => new NotFoundError(MESSAGES.artworkNotFound))
    .then((artwork) => {
      if (!artwork.owner.equals(req.user._id)) {
        throw new ForbiddenError(MESSAGES.forbiddenDelete);
      }
      return artwork.deleteOne().then(() => res.send({ message: MESSAGES.artworkDeleted }));
    })
    .catch(next);
};
