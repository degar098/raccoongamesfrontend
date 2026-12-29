import { z } from 'zod';

export const registerSchema = z.object({
    username: z
        .string('requerido')
        .min(5, 'usuarioCorto')
        .max(20, 'usuarioLargo')
        .regex(/^[a-zA-Z0-9_]+$/, 'usuarioFormato'),

    email: z.email({
        error: (email) => email.input === undefined
            ? 'requerido'
            : 'correo'
    }),
    password: z
        .string('requerido')
        .min(6, 'contrasenaCorta')
        .max(20, 'contrasenaLarga'),
    confirm: z
        .string('requerido')
        .min(6, 'contrasenaCorta')
        .max(20, 'contrasenaLarga')
})
    .refine((data) => data.password === data.confirm, {
        message: 'noCoinciden',
        path: ["confirm"]
    });
