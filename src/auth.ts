import Credentials from 'next-auth/providers/credentials';
import { authConfig } from '../auth.config';
import { db } from '@/drizzle/db';
import NextAuth from 'next-auth';
import bcrypt from 'bcryptjs';
import { z } from 'zod';

const algerianPhoneNumberRegex = /^(?:\+213|0)(5|6|7)\d{8}$/;

const authSchema = z.object({
    phoneNumber: z.string().regex(algerianPhoneNumberRegex, "Numéro de téléphone non valide."),
    password: z
        .string()
        .min(8, "Le mot de passe doit contenir au moins 8 caractères.")
        .regex(/[a-zA-Z]/, "Le mot de passe doit contenir au moins une lettre.")
        .regex(/\d/, "Le mot de passe doit contenir au moins un chiffre.")
        .regex(/[@$!%*?&]/, "Le mot de passe doit contenir au moins un caractère spécial."),
});

export const { auth, signIn, signOut } = NextAuth({
    ...authConfig,
    providers: [Credentials({
        async authorize(credentials) {
            const parsedCredentials = authSchema
            .safeParse(credentials);
            if (parsedCredentials.success) {
                const { phoneNumber, password } = parsedCredentials.data;
                const user = await db.query.users.findFirst({
                    where: ((users, {eq}) => eq(users.phoneNumber, phoneNumber))
                })
            if (!user) return null;

            const passwordMatch = await bcrypt.compare(password, user.password)
            if(passwordMatch) return user;
        }
        console.log('Invalid credentials');
        return null;
    },
    })],
    
});