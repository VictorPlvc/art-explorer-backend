const router = require('express').Router();
const auth = require('../middlewares/auth');
const usersRouter = require('./users');
const artworksRouter = require('./artworks');
const { createUser, login } = require('../controllers/users');
const { validateSignup, validateSignin } = require('../middlewares/validation');
const NotFoundError = require('../errors/NotFoundError');
const { MESSAGES } = require('../utils/constants');

// Rutas públicas
router.post('/signup', validateSignup, createUser);
router.post('/signin', validateSignin, login);

// A partir de aquí, todas las rutas requieren un JWT válido
router.use(auth);
router.use('/users', usersRouter);
router.use('/artworks', artworksRouter);

router.use((req, res, next) => next(new NotFoundError(MESSAGES.routeNotFound)));

module.exports = router;
