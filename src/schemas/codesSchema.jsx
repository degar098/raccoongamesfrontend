import { z } from 'zod';


export const parseCodes = (text) =>
    [...new Set(String(text ?? '').split(/[\s,;]+/).map((c) => c.trim()).filter(Boolean))];

const codeRule = z.string()
    .min(4, 'codigo')
    .max(50, 'codigo')
    .regex(/^[A-Za-z0-9-]+$/, 'codigo');

export const codesSchema = z.object({
    codigos: z.string('sinCodigos')
})
    .superRefine((data, ctx) => {
        const codes = parseCodes(data.codigos);
        if (codes.length === 0) {
            ctx.addIssue({ code: 'custom', path: ['codigos'], message: 'sinCodigos' });
            return;
        }
        if (codes.length > 500) {
            ctx.addIssue({ code: 'custom', path: ['codigos'], message: 'muchosCodigos' });
            return;
        }
        for (const code of codes) {
            const result = codeRule.safeParse(code);
            if (!result.success) {
                ctx.addIssue({ code: 'custom', path: ['codigos'],
                               message: `codigo::${code}` });
                return;
            }
        }
    });
