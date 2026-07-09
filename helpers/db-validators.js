const Role = require('../models/role');
const Usuario = require('../models/usuario');

const esRoleValido = async (rol = '') => {
    const existeRol = await Role.findOne({ rol });

    if (!existeRol) {
        throw new Error(`El rol ${rol} no esta registrado en la DB`);
    }
};

const emailExiste = async( correo = '' ) => {
    // 1. Verificar si el correo ya existe en la BD
    const existeEmail = await Usuario.findOne({ correo });
    if ( existeEmail ) {
        // Al lanzar un throw Error, express-validator lo atrapa automáticamente
        throw new Error(`El correo: ${ correo }, ya está registrado en la BD`);
    }
}

// No olvides exportarla para poder usarla en otros archivos
module.exports = {
    emailExiste
}

/*module.exports = {
    esRoleValido
};*/

const existeUsuarioPorId = async (id) => {
  const existeUsuario = await Usuario.findById(id);

  if (!existeUsuario) {
    throw new Error(`El Usuario con ${id} no existe en la DB`);
  }
};

module.exports = {
  esRoleValido,
  emailExiste,
  existeUsuarioPorId
};