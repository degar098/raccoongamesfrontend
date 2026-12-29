import { z } from 'zod';

export const profileSchema = z.object({
    username: z
        .string('requerido')
        .trim()
        .min(5, 'usuarioCorto')
        .max(20, 'usuarioLargo')
        .regex(/^[a-zA-Z0-9_]+$/, 'usuarioFormato'),
});

export const passwordSchema = z.object({
    currentPassword: z
        .string('requerido')
        .min(1, 'requerido'),
    newPassword: z
        .string('requerido')
        .min(6, 'contrasenaCorta')
        .max(20, 'contrasenaLarga'),
    confirm: z
        .string('requerido')
        .min(1, 'requerido'),
})
    .refine((data) => data.newPassword === data.confirm, {
        message: 'noCoinciden',
        path: ['confirm']
    })
    .refine((data) => data.newPassword !== data.currentPassword, {
        message: 'contrasenaIgual',
        path: ['newPassword']
    });
