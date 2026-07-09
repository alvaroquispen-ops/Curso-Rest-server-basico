const mongoose = require('mongoose');

const dbConnection = async() => {
    try {
        const db = await mongoose.connect( process.env.MONGO_CNN );
        console.log('Base de datos online');
        
        // 🚨 AGREGA ESTAS DOS LÍNEAS DE PRUEBA:
        console.log('-> Conectado a la BD:', db.connection.name);
        console.log('-> Colecciones disponibles:', Object.keys(db.connection.collections));

    } catch (error) {
        console.log(error);
        throw new Error('Error a la hora de iniciar la base de datos');
    }
}

module.exports = {
    dbConnection
}