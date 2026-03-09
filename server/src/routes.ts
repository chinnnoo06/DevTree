import express from 'express';
import { body, param } from 'express-validator';
import { createAcount, getUser, getUserByHandle, login, searchUserByHandle, updateProfile, uploadImage } from './controllers/index.controller';
import { handleInputErrors } from './middleware/validation';
import { authenticate } from './middleware/auth';

const router = express.Router();

/* Auth */
router.post('/auth/register',
    body('name').notEmpty().withMessage('El nombre es obligatorio'),
    body('handle').notEmpty().withMessage('El nombre de usuario es obligatorio'),
    body('email').isEmail().toLowerCase().withMessage('Email invalido'),
    body('password').isLength({ min: 8 }).withMessage('Mínimo 8 caracteres'),
    handleInputErrors,
    createAcount
)

router.post('/auth/login',
    body('email').isEmail().toLowerCase().withMessage('Email invalido'),
    body('password').notEmpty().withMessage('La contraseña es obligatoria'),
    handleInputErrors,
    login
)

router.get('/user',
    authenticate,
    getUser
)

router.patch('/user',
    authenticate,
    body('handle').notEmpty().withMessage('El nombre de usuario es obligatorio'),
    body('description').notEmpty().withMessage('La descripción es obligatoria').isLength({ max: 100 }).withMessage('Máximo 100 caracteres'),
    body('links').notEmpty().withMessage('Los links de usuario son obligatorios'),
    handleInputErrors,
    updateProfile
)

router.post('/user/image',
    authenticate,
    uploadImage
)

router.get('/:handle',
    getUserByHandle
)

router.post('/search',
    body('handle').notEmpty().withMessage('El nombre de usuario es obligatorio'),
    handleInputErrors,
    searchUserByHandle
)

export default router;