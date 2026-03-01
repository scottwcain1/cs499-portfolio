const jwt = require('jsonwebtoken');

module.exports.login = function(req, res) {
  const { username, password } = req.body;

  if (username === 'admin' && password === 'admin') {
    const token = jwt.sign({ user: 'admin' }, 'secretKey', { expiresIn: '1h' });
    return res.status(200).json({ token });
  }

  return res.status(401).json({ message: 'Unauthorized' });
};