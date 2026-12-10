import { z } from 'zod';

export const productSchema = z.object({
    titulo: z.string('Título del producto requerido')
            .trim()
            .min(1, 'Título del producto requerido'),
    descripcion: z.string('Descripción del producto requerida')
            .trim()
            .min(1, 'Descripción del producto requerida'),
    plataforma: z.enum(['steam', 'playstation', 'xbox', 'nintendo'], 'Selecciona una plataforma'),
    genero: z.string('Género del producto requerido')
            .trim()
            .min(1, 'Género del producto requerido'),
    formato: z.enum(['fisico', 'digital'], 'Selecciona un formato'),
    condicion: z.enum(['nuevo', 'seminuevo'], 'Selecciona una condición'),
    estadoDescripcion: z.string().trim().optional(),
    precio: z.number('Precio del producto requerido')
            .positive('El precio debe ser mayor a 0'),
    stock: z.number('El stock debe ser un número')
            .int('El stock debe ser un número entero')
            .min(0, 'El stock no puede ser negativo'),
})
    .superRefine((data, ctx) => {
        if(data.formato === 'digital' && data.condicion === 'seminuevo'){
            ctx.addIssue({ code: 'custom', path: ['condicion'],
                message: 'Un juego digital no puede ser seminuevo' });
        }
        if(data.condicion === 'seminuevo' && !data.estadoDescripcion){
            ctx.addIssue({ code: 'custom', path: ['estadoDescripcion'],
                message: 'Describe el estado del juego seminuevo' });
        }
    });
