import { z } from 'zod';


export const parseCodes = (text) =>
    [...new Set(String(text ?? '').split(/[\s,;]+/).map((c) => c.trim()).filter(Boolean))];

const codeRule = z.string()
    .min(4, 'Cada código debe tener al menos 4 caracteres')
    .max(50, 'Cada código puede tener máximo 50 caracteres')
    .regex(/^[A-Za-z0-9-]+$/, 'Los códigos solo pueden tener letras, números y guiones');

export const codesSchema = z.object({
    codigos: z.string('Escribe al menos un código')
})
    .superRefine((data, ctx) => {
        const codes = parseCodes(data.codigos);
        if (codes.length === 0) {
            ctx.addIssue({ code: 'custom', path: ['codigos'], message: 'Escribe al menos un código' });
            return;
        }
        if (codes.length > 500) {
            ctx.addIssue({ code: 'custom', path: ['codigos'], message: 'Puedes agregar máximo 500 códigos a la vez' });
            return;
        }
        for (const code of codes) {
            const result = codeRule.safeParse(code);
            if (!result.success) {
                ctx.addIssue({ code: 'custom', path: ['codigos'],
                               message: `"${code}": ${result.error.issues[0].message}` });
                return;
            }
        }
    });
