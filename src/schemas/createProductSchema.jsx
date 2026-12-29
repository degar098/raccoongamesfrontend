import { z } from 'zod';

export const productSchema = z.object({
    titulo: z.string('requerido')
            .trim()
            .min(1, 'requerido'),
    descripcion: z.string('requerido')
            .trim()
            .min(1, 'requerido'),
    plataforma: z.enum(['steam', 'playstation', 'xbox', 'nintendo'], 'opcion'),
    genero: z.string('requerido')
            .trim()
            .min(1, 'requerido'),
    formato: z.enum(['fisico', 'digital'], 'opcion'),
    condicion: z.enum(['nuevo', 'seminuevo'], 'opcion'),
    estadoDescripcion: z.string().trim().optional(),
    precio: z.number('precio')
            .positive('precio'),
    stock: z.number('existencias')
            .int('existencias')
            .min(0, 'existencias'),
})
    .superRefine((data, ctx) => {
        if(data.plataforma === 'steam' && data.formato !== 'digital'){
            ctx.addIssue({ code: 'custom', path: ['plataforma'],
                message: 'steamDigital' });
        }
        if(data.formato === 'digital' && data.condicion === 'seminuevo'){
            ctx.addIssue({ code: 'custom', path: ['condicion'],
                message: 'digitalUsado' });
        }
        if(data.condicion === 'seminuevo' && !data.estadoDescripcion){
            ctx.addIssue({ code: 'custom', path: ['estadoDescripcion'],
                message: 'estadoUsado' });
        }
    });
