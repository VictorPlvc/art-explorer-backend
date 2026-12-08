const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/user');
const { jwtSecret } = require('../config');
const NotFoundError = require('../errors/NotFoundError');
const UnauthorizedError = require('../errors/UnauthorizedError');
const {
  CREATED, JWT_EXPIRES_IN, SALT_ROUNDS, MESSAGES,
} = require('../utils/constants');

module.exports.createUser = (req, res, next) => {
  const { email, password, name } = req.body;

  bcrypt.hash(password, SALT_ROUNDS)
    .then((hash) => User.create({ email, password: hash, name }))
    .then((user) => res.status(CREATED).send({
      _id: user._id,
      email: user.email,
      name: user.name,
    }))
    .catch(next);
};

module.exports.login = (req, res, next) => {
  const { email, password } = req.body;

  User.findOne({ email: email.toLowerCase() }).select('+password')
    .then((user) => {
      if (!user) throw new UnauthorizedError(MESSAGES.wrongCredentials);
      return bcrypt.compare(password, user.password).then((isMatch) => {
        if (!isMatch) throw new UnauthorizedError(MESSAGES.wrongCredentials);
        const token = jwt.sign({ _id: user._id }, jwtSecret, { expiresIn: JWT_EXPIRES_IN });
        res.send({ token });
      });
    })
    .catch(next);
};

module.exports.getCurrentUser = (req, res, next) => {
  User.findById(req.user._id)
    .orFail(() => new NotFoundError(MESSAGES.userNotFound))
    .then((user) => res.send({ email: user.email, name: user.name }))
    .catch(next);
};
