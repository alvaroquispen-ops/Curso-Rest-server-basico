/*const { Router } = require('express');

const router = Router();

router.get('/', (req, res) => {
    res.json({
        msg: 'get API'
    });
});

router.put('/', (req, res) => {
    res.json({
        msg: 'put API'
    });
});

router.post('/', (req, res) => {
    res.json({
        msg: 'post API'
    });
});

router.delete('/', (req, res) => {
    res.json({
        msg: 'delete API'
    });
});

router.patch('/', (req, res) => {
    res.json({
        msg: 'patch API'
    });
});

module.exports = router;*/



const { Router } = require('express');
const { check } = require('express-validator');
const Role = require('../models/role');
const { validarCampos } = require('../middlewares/validar-campos');
const { emailExiste } = require('../helpers/db-validators');
const { esRoleValido } = require('../helpers/db-validators');
const {existeUsuarioPorId } = require('../helpers/db-validators');


const {
    usuariosGet,
    usuariosPut,
    usuariosPost,
    usuariosDelete,
    usuariosPatch
} = require('../controller/usuarios');

const router = Router();

router.get('/', usuariosGet);
router.put(
  '/:id',
  [
    check('id', 'No es un ID válido').isMongoId(),
    check('id').custom(existeUsuarioPorId),
    check('rol').custom(esRoleValido),
    validarCampos
  ],
  usuariosPut
);
router.post('/', [
    check('nombre', 'El Nombre es obligatorio').not().isEmpty(),
    check('password', 'El Password obligatorio y mas de 6 letras').isLength({ min: 6 }),
    check('correo', 'El correo no es valido').isEmail(),
    check('correo').custom( emailExiste ),
    validarCampos
], usuariosPost);
router.delete(
    '/:id',
    [
        check('id', 'No es un ID valido').isMongoId(),
        check('id').custom(existeUsuarioPorId),
        validarCampos
    ],
    usuariosDelete
);
router.patch('/', usuariosPatch);


module.exports = router;

