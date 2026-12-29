import { z } from 'zod';

export const validateCard = (numero) =>{
    const cleanNum = numero.replace(/\D/g, '');
    let sum = 0;
    let isEven = false;

    for (let i = cleanNum.length - 1; i >= 0; i--){
        let digit = parseInt(cleanNum.charAt(i), 10);

        if (isEven){
            digit *=2
            if (digit > 9 )
                digit -= 9;
        }

        sum += digit;
        isEven = !isEven
    }

    return sum % 10 === 0;
};

const pickupSchema = z.object({
    paymentMethod: z.literal('pickup'), 
    userName: z.string()
                .trim()
                .min(3, 'nombreRecoge')
                .max(50, 'nombreLargo')
}); 

const cardSchema = z.object({
    paymentMethod: z.literal('card'), 
    cardName: z.string() 
                .trim()
                .min(3, 'nombreRecoge')
                .max(50, 'nombreLargo')
                .regex(/^[\p{L}\p{M}\s.'-]+$/u, {
                    message: 'nombreFormato'
                }),
    cardNumber: z.string()
                 .trim()
                 .min(1, 'requerido')
                 .transform( val => val.replace(/\s+/g, ''))
                 .refine( val => /^\d+$/.test(val), 'tarjeta')
                 .refine( val => val.length >= 13 && val.length <=19, 'tarjeta')
                 .refine( val => validateCard(val), 'tarjeta'),

    expirationDate: z.string() 
                .trim()
                .min(1, 'requerido')
                .regex(/^(0[1-9]|1[0-2])\/?([0-9]{2})$/, 'vencimiento' )
                .refine( (date)=> {
                    const [month, year] = date.split('/');
                    const currentYear = new Date().getFullYear() % 100;
                    const currentMonth = new Date().getMonth() + 1;

                    const expMonth = parseInt(month,10);
                    const expYear = parseInt(year, 10);

                    if(expYear < currentYear) return false;
                    if(expYear === currentYear && expMonth < currentMonth) return false;

                    return true;
                }, 'vencida'),
ccv: z.string() 
      .trim()
      .min(1, 'requerido')
      .regex(/^\d+$/, 'ccv')
      .refine(val => val.length === 3, 'ccv'),
}); 

export const paymentSchema = z.discriminatedUnion('paymentMethod', [
    pickupSchema,
    cardSchema
]);