const { Schema, model } = require('mongoose');

const RoleSchema = Schema({
    rol: {
        type: String,
        required: [true, 'El Rol es Obligatorio']
    }
});

// El tercer argumento 'roles' le dice a Mongoose la colección exacta en Compass
module.exports = model('Role', RoleSchema, 'roles');