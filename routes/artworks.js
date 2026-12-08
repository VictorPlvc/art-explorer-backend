const router = require('express').Router();
const { getSavedArtworks, saveArtwork, deleteArtwork } = require('../controllers/artworks');
const { validateArtwork, validateArtworkId } = require('../middlewares/validation');

router.get('/', getSavedArtworks);
router.post('/', validateArtwork, saveArtwork);
router.delete('/:artworkId', validateArtworkId, deleteArtwork);

module.exports = router;
