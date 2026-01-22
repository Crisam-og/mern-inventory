import {z} from 'zod'

export const registerUserSchema = z.object({
    name: z
    .string({
        required_error: 'El nombre es requerido',
        invalid_type_error : "El nombre solo debe contener letras" ,
    }).max(30,{
        message: 'El nombre debe tener máximo 30 caracteres'
    }).min(3,{
        message: 'El nombre debe tener al menos 3 caracteres'
    }),
    lastname: z.string({
        required_error: 'El apellido es requerido',
        invalid_type_error : "El nombre solo debe contener letras" ,
    }).max(30,{
        message: 'El apellido debe tener máximo 30 caracteres'
    }).min(3,{
        message: 'El apellido debe tener al menos 3 caracteres'
    }),
    username: z.string({
        required_error: 'El nombre de usuario es requerido',
    }).max(10,{
        message: 'El username debe tener máximo 10 caracteres'
    }).min(3,{
        message: 'El username debe tener al menos 3 caracteres'
    }),
    email: z.string({
        required_error: 'El email es requerido',
    }).email({
        message: 'El email es inválido'
    }),
    password: z
    .string({
        required_error: 'El password es requerido',
    }).min(6,{
        message: 'El password debe tener al menos 6 caracteres'
    })
});

export const loginUserSchema = z.object({
    username: z.string({
        required_error: 'El nombre de usuario es requerido',
    }),
    password: z.string({
        required_error: 'El password es requerido',
    }).min(6,{
        message: 'Ingrese una contraseña',
    }),
});