import { z } from 'zod';

export const profileSchema = z.object({
    username: z
        .string('Nombre de usuario requerido')
        .trim()
        .min(5, 'El nombre de usuario debe tener al menos 5 caracteres')
        .max(20, 'El nombre de usuario no puede tener más de 20 caracteres')
        .regex(/^[a-zA-Z0-9_]+$/, 'El nombre de usuario solo puede contener letras, números y guion bajo'),
});

export const passwordSchema = z.object({
    currentPassword: z
        .string('Contraseña actual requerida')
        .min(1, 'Contraseña actual requerida'),
    newPassword: z
        .string('Nueva contraseña requerida')
        .min(6, 'La nueva contraseña debe tener al menos 6 caracteres')
        .max(20, 'La nueva contraseña no puede tener más de 20 caracteres'),
    confirm: z
        .string('Confirma la nueva contraseña')
        .min(1, 'Confirma la nueva contraseña'),
})
    .refine((data) => data.newPassword === data.confirm, {
        message: 'Las contraseñas no coinciden',
        path: ['confirm']
    })
    .refine((data) => data.newPassword !== data.currentPassword, {
        message: 'La nueva contraseña debe ser diferente a la actual',
        path: ['newPassword']
    });
