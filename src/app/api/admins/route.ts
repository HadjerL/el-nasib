import { NextResponse } from 'next/server';
import { db } from '@/drizzle/db';
import { users } from '@/drizzle/schema/users/users';
import { eq } from 'drizzle-orm';
import { hash } from 'bcryptjs';
import { z } from 'zod';

// Schema matching your frontend validation
const userApiSchema = z.object({
  firstName: z.string().min(1).max(255),
  lastName: z.string().min(1).max(255),
  password: z.string().min(8),
  phoneNumber: z.string().regex(/^(?:\+213|0)(5|6|7)\d{8}$/),
  role: z.enum(["Admin", "Moderateur"]),
});

export async function POST(request: Request) {
    try {
        const formData = await request.formData();
        
        // Extract and validate form data
        const rawData = {
            firstName: formData.get('firstName'),
            lastName: formData.get('lastName'),
            password: formData.get('password'),
            phoneNumber: formData.get('phoneNumber'),
            role: formData.get('role'),
        };
        
        const validatedData = userApiSchema.parse(rawData);
        
        // Check if phone number already exists
        const existingUser = await db
            .select()
            .from(users)
            .where(eq(users.phoneNumber, validatedData.phoneNumber))
            .limit(1);
            
        if (existingUser.length > 0) {
            return NextResponse.json(
                { error: "Ce numéro de téléphone est déjà utilisé." },
                { status: 400 }
            );
        }

        // Hash password
        const hashedPassword = await hash(validatedData.password, 10);

        // Create new user
        const [newUser] = await db
            .insert(users)
            .values({
                ...validatedData,
                password: hashedPassword,
            })
            .returning();
        
        return NextResponse.json(newUser);
        
    } catch (error) {
        console.error('Error creating user:', error);

        if (error instanceof z.ZodError) {
            return NextResponse.json(
                { error: "Données invalides", details: error.errors },
                { status: 400 }
            );
        }

        return NextResponse.json(
            { error: "Erreur lors de la création de l'utilisateur" },
            { status: 500 }
        );
    }
}