import { z } from 'zod';

export const loginSchema = z.object({
    email: z.email({
        error: (email) => email.input === undefined
            ? 'requerido'
            : 'correo'
    }),
    password: z
        .string('requerido')
        .min(6, 'contrasenaCorta')
        .max(20, 'contrasenaLarga'),
});
