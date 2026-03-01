const jwt = require('jsonwebtoken');
const mongoose = require('mongoose');
const User = mongoose.model('users');

module.exports.login = function(req, res) {
  const { email, password } = req.body;

  User.findOne({ email: email }, (err, user) => {
    if (err) return res.status(500).json(err);

    if (!user || !user.validPassword(password)) {
      return res.status(401).json({ message: 'Unauthorized' });
    }

    const token = user.generateJwt();
    return res.status(200).json({ token });
  });
};