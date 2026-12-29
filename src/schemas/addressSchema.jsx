import { z } from 'zod';

export const addressSchema = z.object({
  name: z.string()
    .min(2, { message: 'nombreCorto' })
    .max(50, { message: 'nombreLargo' })
    .regex(/^[\p{L}\p{M}\s.'-]+$/u, {
      message: 'nombreFormato'
    }),

  // Sin lista de caracteres permitidos: hay domicilios con "/", "°" u otros alfabetos
  address: z.string()
    .min(10, { message: 'direccionCorta' })
    .max(200, { message: 'direccionLarga' }),

  phone: z.string()
    .min(10, { message: 'telefono' })
    .max(15, { message: 'telefono' })
    .regex(/^[\d\s\+\-\(\)]+$/, {
      message: 'telefono'
    })
    .transform((val) => val.replace(/\s+/g, ''))
    .refine((val) => {
      const digitsOnly = val.replace(/\D/g, '');
      return digitsOnly.length >= 10;
    }, { message: 'telefono' })
});