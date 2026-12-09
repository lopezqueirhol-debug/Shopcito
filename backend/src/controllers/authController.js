const jwt = require('jsonwebtoken');
const User = require('../models/User');
const { formatUser } = require('../views/userView');

const generateToken = (user) =>{
    return jwt.sign({ id: user._id, role: user.role}, process.env.JWT_SECRET,
        {expiresIn: '1d' });
    
  
        const register = async (req, res) => {
            const { name, email, password } = req.body;
            try {
                user = await User.create({ name, email, password });

            } catch (error){
                if (error.code === 11000){
                    return res.status(409).json({ error: 'El email ya esta registrado'});
                }
                throw error;

            }


            res.status(201).json({ token: generateToken(user), user: formatUser(user) })
        };

        module.exports = { register };
}
