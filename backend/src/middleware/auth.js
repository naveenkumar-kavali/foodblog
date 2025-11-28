const jwt = require('jsonwebtoken');


module.exports = function (req, res, next) {
  const auth = req.headers.authorization;
  console.log('Authorization header:', auth); // <-- add this
  if (!auth) return res.status(401).json({ message: 'No token provided' });
  const parts = auth.split(' ');
  if (parts.length !== 2) return res.status(401).json({ message: 'Token error' });
  const token = parts[1];
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET || 'change_this_secret');
    req.userId = decoded.id;
    console.log('Decoded userId:', req.userId); // <-- add this
    next();
  } catch (err) {
    return res.status(401).json({ message: 'Invalid token' });
  }
};
