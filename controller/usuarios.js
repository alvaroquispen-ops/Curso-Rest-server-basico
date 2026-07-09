const { response } = require('express');
const bcryptjs = require('bcryptjs');
const Usuario = require('../models/usuario');
const { validationResult } = require('express-validator');
const Role = require('../models/role');

const validarCampos = (req, res, next) => {
    const errors = validationResult(req);

    if (!errors.isEmpty()) {
        return res.status(400).json(errors);
    }

    next();
};

module.exports = {
    validarCampos
};

const usuariosGet = async(req = request, res = response) => {
    /*res.json({
        msg: 'get API - controller'
    });*/
    
    
    /*const query = req.query;

res.json({
    msg: 'get API - controller',
    query
});*/


/*const { q, nombre = 'no envia', apikey } = req.query;

res.json({
    msg: 'get API - controller',
    q,
    nombre,
    apikey
});*/
 const { limite = 5, desde = 0 } = req.query; // Indicamos que vamos a recibir los parámetros: limite y desde

  const query = { estado: true };

  const [total, usuarios] = await Promise.all([
    Usuario.countDocuments(query), // Retorna el total de usuarios
    Usuario.find(query)
      .skip(Number(desde))
      .limit(Number(limite))
  ]);

  res.json({
    total,
    usuarios
  });
  // Encuentra los registros de la DB desde la posición indicada hasta el límite establecido
  /*
  const usuarios = await Usuario.find(query)
    .skip(Number(desde))
    .limit(Number(limite));

  const total = await Usuario.countDocuments(query);
  */
};

const usuariosPut = async (req, res = response) => {
    const { id } = req.params; // params puede traer muchos datos.

    // Excluyo password, google y correo (no se actualizan) y todo lo demás lo almaceno en resto
    const { _id,password, google, correo, ...resto } = req.body;

    // POR HACER: validar id contra la DB
    if (password) {
        // Encriptar la contraseña en caso que venga en el body
        const salt = bcryptjs.genSaltSync(); // cantidad de vueltas que hará la encriptación (por defecto 10)
        resto.password = bcryptjs.hashSync(password, salt); // encripta el password
    }

    // Actualiza el registro: lo busca por id y actualiza con los valores de resto
   const usuario = await Usuario.findByIdAndUpdate(id, resto);

    res.json({
        msg: 'put API - controller',
        usuario
    });
};

const usuariosPost = async (req, res = response) => {

    const errores = validationResult(req);

    if (!errores.isEmpty()) {
        return res.status(400).json(errores);
    }

    const { nombre, correo, password, rol } = req.body;

    // verificar si existe correo
    /*const existeEmail = await Usuario.findOne({ correo });

    if (existeEmail) {
        return res.status(400).json({
            msg: 'El correo ya esta registrado'
        });
    }*/

    const usuario = new Usuario({ nombre, correo, password, rol });

    // encriptar la contraseña
    const salt = bcryptjs.genSaltSync(); // cantidad de vueltas (por defecto 10)
    usuario.password = bcryptjs.hashSync(password, salt);

    await usuario.save(); // guardar en BD

    res.json({
        msg: 'post API - controller',
        usuario
    });
};

const usuariosDelete = async (req, res = response) => {
    const { id } = req.params;

    // Borrado físico
    // const usuario = await Usuario.findByIdAndDelete(id);

    // Borrado lógico
    const usuario = await Usuario.findByIdAndUpdate(id, { estado: false });

    res.json({
        usuario
    });
};

const usuariosPatch = (req, res = response) => {
    res.json({
        msg: 'patch API - controller'
    });
};

// Se exporta un objeto porque habrá muchos controladores
module.exports = {
    usuariosGet,
    usuariosPut,
    usuariosPost,
    usuariosDelete,
    usuariosPatch
};