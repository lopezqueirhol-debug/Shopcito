const jwt = require('jsonwebtoken');
const User = require('../models/User');
const { formatUser } = require('../views/userView');

const generateToken = (user) =>
  jwt.sign({ id: user._id, role: user.role }, process.env.JWT_SECRET, { expiresIn: '1d' });

const register = async (req, res) => {
  const { name, email, password } = req.body || {};

  let user;
  try {
    user = await User.create({ name, email, password });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(409).json({ message: 'El email ya esta registrado' });
    }
    throw error;
  }

  res.status(201).json({ token: generateToken(user), user: formatUser(user) });
};

const login = async (req, res) => {
  const { email, password } = req.body || {};

  if (!email || !password || typeof email !== 'string' || typeof password !== 'string') {
    return res.status(400).json({ message: 'Email y contrasena son obligatorios' });
  }

  const user = await User.findOne({ email: email.toLowerCase().trim() }).select('+password');

  if (!user || !(await user.comparePassword(password))) {
    return res.status(401).json({ message: 'Credenciales invalidas' });
  }

  res.json({ token: generateToken(user), user: formatUser(user) });
};

module.exports = { register, login };