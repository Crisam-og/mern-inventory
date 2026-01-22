import {z} from 'zod'

export const productCreateSchema = z.object({
    name: z.string({
        required_error: 'El nombre del producto es requerido'
    }).max(50,{
        message: 'El nombre debe tener máximo 50 caracteres'
    }).min(3,{
        message: 'El nombre debe tener al menos 3 caracteres'
    }),
    description: z.string({
        required_error: 'La descripción del producto es requerida'
    }),
    price: z.string().or(z.number()).transform(val => Number(val)),
    quantity: z.string().or(z.number()).transform(val => Number(val)),
    category: z.string({
        required_error: 'La categoría del producto es requerida'
    }),
    image: z.any().optional(),
    status: z.boolean().optional()
    // name: z.string().min(3).max(255).required(),
    // category: z.string().min(3).max(255).required(),
    // supplier: z.string().min(3).max(255).required(),
    // price: z.number().min(0).required(),
    // quantity: z.number().min(0).required(),
    // image: z.string().url().optional()
})