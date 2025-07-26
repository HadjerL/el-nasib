// app/api/users/[id]/route.ts
import { NextResponse } from 'next/server';
import { db } from '@/drizzle/db';
import { NewUserSchema, users } from '@/drizzle/schema/users/users';
import { eq } from 'drizzle-orm';
import { hashPassword, verifyPassword } from '@/lib/auth';

export async function PUT(
    request: Request,
    props: {
        params: Promise<{ id: string }>
    }
) {
    try {
        const { id } = await props.params;
        const formData = await request.formData();

        // Extract form data
        const firstName = formData.get('firstName') as string;
        const lastName = formData.get('lastName') as string;
        const phoneNumber = formData.get('phoneNumber') as string;
        const role = formData.get('role') as 'Admin' | 'Moderateur';
        const currentPassword = formData.get('currentPassword') as string | null;
        const newPassword = formData.get('newPassword') as string | null;

        // Get current user data
        const [currentUser] = await db.select()
            .from(users)
            .where(eq(users.id, id))
            .limit(1);

        if (!currentUser) {
            return NextResponse.json(
                { error: "Utilisateur non trouvé" },
                { status: 404 }
            );
        }

        // Initialize update data with non-password fields
        const updateData: Partial<typeof users.$inferInsert> = {
            firstName,
            lastName,
            phoneNumber,
            role,
        };

        // Handle password change only if newPassword is provided
        if (newPassword && newPassword.length > 0) {
            if (!currentPassword) {
                return NextResponse.json(
                    { error: "Le mot de passe actuel est requis pour changer le mot de passe" },
                    { status: 400 }
                );
            }

            const passwordMatch = await verifyPassword(currentPassword, currentUser.password);
            if (!passwordMatch) {
                return NextResponse.json(
                    { error: "Mot de passe actuel incorrect" },
                    { status: 401 }
                );
            }

            updateData.password = await hashPassword(newPassword);
        }

        // Validate the update data
        const validatedData = NewUserSchema.parse({
          ...currentUser, // Include existing values
          ...updateData,  // Override with updated values
        });

        // Update user
        const [updatedUser] = await db.update(users)
            .set(validatedData)
            .where(eq(users.id, id))
            .returning();

        return NextResponse.json({
            firstName: updatedUser.firstName,
            lastName: updatedUser.lastName,
            phoneNumber: updateData.phoneNumber,
            role: updateData.role,
        });
    } catch (error) {
        console.error('Error updating user:', error);
        return NextResponse.json(
            { error: "Erreur lors de la mise à jour de l'utilisateur" },
            { status: 500 }
        );
    }
}