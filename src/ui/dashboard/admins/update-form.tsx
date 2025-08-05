// components/forms/UpdateUserForm.tsx
'use client'
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { toast, ToastContainer } from "react-toastify";
import { zodResolver } from "@hookform/resolvers/zod";
import { TUser } from "@/drizzle/schema/users/users";
import { Button } from "@/components/ui/button";
import 'react-toastify/dist/ReactToastify.css';
import { Input } from "@/components/ui/input";
import { useRouter } from 'next/navigation';
import { useForm } from "react-hook-form";
import { z } from "zod";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import { useState } from "react";
import { resolve } from "path";

const algerianPhoneNumberRegex = /^(?:\+213|0)(5|6|7)\d{8}$/;

const updateUserSchema = z.object({
    firstName: z
        .string()
        .min(1, "Le prénom est requis.")
        .max(255, "Le prénom ne peut pas dépasser 255 caractères."),
    lastName: z
        .string()
        .min(1, "Le nom est requis.")
        .max(255, "Le nom ne peut pas dépasser 255 caractères."),
    currentPassword: z
        .string()
        .optional()
        .refine((val) => !val || val.length >=1, {
            message: "Le mot de passe actuel est requis pour les modifications",
        }), 
    newPassword: z
        .string()
        .optional() // Optional field
        .refine((val) => !val || val.length >= 8, {
            message: "Le mot de passe doit contenir au moins 8 caractères.",
        })
        .refine((val) => !val || /[a-zA-Z]/.test(val), {
            message: "Le mot de passe doit contenir au moins une lettre.",
        })
        .refine((val) => !val || /\d/.test(val), {
            message: "Le mot de passe doit contenir au moins un chiffre.",
        })
        .refine((val) => !val || /[@$!%*?&]/.test(val), {
            message: "Le mot de passe doit contenir au moins un caractère spécial.",
        }),
    phoneNumber: z
        .string()
        .regex(algerianPhoneNumberRegex, "Numéro de téléphone non valide."),
    role: z.enum(["Admin", "Moderateur"], {
        required_error: "Le rôle est requis.",
        invalid_type_error: "Le rôle doit être 'Admin' ou 'Moderateur'.",
    }),
}).superRefine((data, ctx) => {
    // Only run validation logic if `newPassword` is provided
    if (data.newPassword) {
        if (!data.currentPassword) {
            ctx.addIssue({
                code: z.ZodIssueCode.custom,
                message: "Le mot de passe actuel est requis pour changer le mot de passe",
                path: ["currentPassword"],
            });
        }
        if (data.newPassword === data.currentPassword) {
            ctx.addIssue({
                code: z.ZodIssueCode.custom,
                message: "Le nouveau mot de passe doit être différent de l'actuel",
                path: ["newPassword"],
            });
        }
    }
});


export function UpdateForm({ user }: {
    user: TUser;
}) {
    const router = useRouter();
    const form = useForm<z.infer<typeof updateUserSchema>>({
        resolver: zodResolver(updateUserSchema),
        defaultValues: {
            firstName: user.firstName,
            lastName: user.lastName,
            currentPassword: "",
            newPassword: "",
            phoneNumber: user.phoneNumber,
            role: user.role,
        },
    });

    const [loading, setLoading] = useState(false);

    async function onSubmit(values: z.infer<typeof updateUserSchema>) {
        setLoading(true);
        try {
            const formData = new FormData();
    
            formData.append('firstName', values.firstName);
            formData.append('lastName', values.lastName);
            formData.append('phoneNumber', values.phoneNumber);
            formData.append('role', values.role);
    
            // Only append `newPassword` if provided
            if (values.newPassword) {
                formData.append('newPassword', values.newPassword);
            }
    
            // Append `currentPassword` if provided
            if (values.currentPassword) {
                formData.append('currentPassword', values.currentPassword);
            }
    
            const response = await fetch(`/api/admins/${user.id}`, {
                method: 'PUT',
                body: formData,
            });
    
            if (response.ok) {
                toast.success('Le modérateur a été mis à jour avec succès');
                router.push('/managingCenter/dashboard/admins');
                router.refresh();
            } else {
                const errorData = await response.json();
                throw new Error(errorData.error || 'Request failed');
            }
        } catch (error) {
            toast.error(error instanceof Error ? error.message : 'Une erreur est survenue');
            console.error('Error submitting form:', error);
        } finally{
            setLoading(false);
        }
    }
    

    return (
        <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6 w-full">
                {/* Existing fields (firstName, lastName, phoneNumber, role) */}
                <FormField
                    control={form.control}
                    name="lastName"
                    render={({ field }) => (
                        <FormItem>
                            <FormLabel>Nom</FormLabel>
                            <FormControl>
                                <Input placeholder="Nom de moderateur" {...field} />
                            </FormControl>
                            <FormMessage/>
                        </FormItem>
                    )}
                />
                <FormField
                    control={form.control}
                    name="firstName"
                    render={({ field }) => (
                        <FormItem>
                            <FormLabel>Prénom</FormLabel>
                            <FormControl>
                                <Input placeholder="Prénom de moderateur" {...field} />
                            </FormControl>
                            <FormMessage/>
                        </FormItem>
                    )}
                />
                <FormField
                    control={form.control}
                    name="currentPassword"
                    render={({ field }) => (
                        <FormItem>
                            <FormLabel>Mot de passe actuel</FormLabel>
                            <FormControl>
                                <Input type="password" placeholder="Mot de passe actuel" {...field} />
                            </FormControl>
                            <FormMessage/>
                        </FormItem>
                    )}
                />
                
                <FormField
                    control={form.control}
                    name="newPassword"
                    render={({ field }) => (
                        <FormItem>
                            <FormLabel>Nouveau mot de passe (laisser vide pour ne pas changer)</FormLabel>
                            <FormControl>
                                <Input type="password" placeholder="Nouveau mot de passe" {...field} />
                            </FormControl>
                            <FormMessage/>
                        </FormItem>
                    )}
                />
                <FormField
                    control={form.control}
                    name="phoneNumber"
                    render={({ field }) => (
                        <FormItem>
                            <FormLabel>Numéro de téléphone</FormLabel>
                            <FormControl>
                                <Input  placeholder="Numéro de téléphone" {...field} />
                            </FormControl>
                            <FormMessage/>
                        </FormItem>
                    )}
                />
                <FormField
                    control={form.control}
                    name="role"
                    render={() => (
                        <FormItem>
                            <FormLabel>Rôle</FormLabel>
                            <FormControl>
                                <Select>
                                    <SelectTrigger className="w-full">
                                        <SelectValue placeholder="Séléctioner un rôle" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="Admin">Admin</SelectItem>
                                        <SelectItem value="Moderateur">Moderateur</SelectItem>
                                    </SelectContent>
                                </Select>
                            </FormControl>
                            <FormMessage/>
                        </FormItem>
                    )}
                />
                <Button type="submit" disabled={loading}>
                    {loading? 'Modification en cours...' : 'Modifier'}
                </Button>
                <ToastContainer/>
            </form>
        </Form>
    );
}