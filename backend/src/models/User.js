const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: [true, 'El nombre es obligatorio'],
        trim: true,
    },

    email: {
        type: String,
        required: [true, 'El email es obligatorio'],
        unique: true,
        lowercase: true,
        trim: true,
        match: [/\S+@\S+\.\S+/, 'El email no es válido'],

    },

    password: {
        type: String,
        required: [true,'La contrasena es obligatoria'],
        minlength: [6, 'La contrasena debe tener al menos 6 caracteres.'],
        select: false,
    },

    role: {
        type: String,
        enum: {values: ['cliente', 'admin'], message: 'El rol no es valido'},
        default: 'cliente',
    },
},

{timestamps: true}
);

userSchema.pre('save', async function ()
{
   if (!this.isModified('password')) return;
   this.password = await bcrypt.hash(this.password, 10);

});

userSchema.methods.comparePassword = async function (plainPassword) {
    return bcrypt.compare(plainPassword, this.password);

};

module.exports = mongoose.model('User', userSchema);