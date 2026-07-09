const express = require('express');
const cors = require('cors');
const { dbConnection } = require('../database/config');
class Server {
    constructor() {
        this.app = express();
        this.port = process.env.PORT || 3000;
        this.usuariosPath = '/api/usuarios';
        // llamada a conectarDB 
        this.conectarDB();
        // 1. Llamar a los middlewares (ESTO FALTABA)
        this.middlewares();

        // 2. Llamar a las rutas
        this.routes();

        
    }
    async conectarDB() {
    await dbConnection();
}

    // Método de middlewares que expone la carpeta 'public' (ESTO FALTABA)
    middlewares() {
        /*this.app.use(cors());
        this.app.use( express.static('public') );*/

        // CORS
this.app.use(cors());

// Lectura y parseo del body; recibe lo que se envía
this.app.use(express.json());

// Directorio público
this.app.use(express.static('public'));
    }

    routes() {


        /*this.app.get('/', (req, res) => {
            res.send('Hello World');
        });*/
        

        /*this.app.get('/api', (req, res) => {
    res.send('Hello World');
});*/


/*this.app.get('/api', (req, res) => {
    res.json('Hello World');
});*/


/*this.app.get('/api', (req, res) => {
        res.json({
            ok: true,
            msg: 'get API'
        });
    });
    */

    /*this.app.get('/api', (req, res) => {
    res.json({
        msg: 'get API'
    });
});

this.app.put('/api', (req, res) => {
    res.json({
        msg: 'put API'
    });
});

this.app.post('/api', (req, res) => {
    res.json({
        msg: 'post API'
    });
});

this.app.delete('/api', (req, res) => {
    res.json({
        msg: 'delete API'
    });
});*/

this.app.use('/api/usuarios', require('../routes/usuarios'));
    }

    listen() {
        this.app.listen(this.port, () => {
            console.log('Servidor corriendo en puerto', this.port);
        });
    }
}

module.exports = Server;