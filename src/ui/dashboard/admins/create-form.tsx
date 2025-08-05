'use client'
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select"

import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { toast, ToastContainer } from "react-toastify";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/button";
import 'react-toastify/dist/ReactToastify.css';
import { Input } from "@/components/ui/input";
import { useRouter } from 'next/navigation';
import { useForm } from "react-hook-form";
import { z } from "zod"
import { useState } from "react";

const algerianPhoneNumberRegex = /^(?:\+213|0)(5|6|7)\d{8}$/;

const userSchema = z.object({
    firstName: z.string()
        .min(1, "Le prénom est requis.")
        .max(255, "Le prénom ne peut pas dépasser 255 caractères."),
    lastName: z.string()
        .min(1, "Le nom est requis.")
        .max(255, "Le nom ne peut pas dépasser 255 caractères."),
    password: z.string()
        .min(8, "Le mot de passe doit contenir au moins 8 caractères.")
        .regex(/[a-zA-Z]/, "Le mot de passe doit contenir au moins une lettre.")
        .regex(/\d/, "Le mot de passe doit contenir au moins un chiffre.")
        .regex(/[@$!%*?&]/, "Le mot de passe doit contenir au moins un caractère spécial."),
    phoneNumber: z.string()
        .regex(algerianPhoneNumberRegex, "Numéro de téléphone non valide."),
    role: z.enum(["Admin", "Moderateur"], {
        required_error: "Le rôle est requis.",
        invalid_type_error: "Le rôle doit être 'Admin' ou 'Moderateur'."
    }),
});


export default function CreateForm(){

    const router = useRouter();
    const form = useForm<z.infer<typeof userSchema>>({
        resolver: zodResolver(userSchema),
        defaultValues: {
            firstName: "",
            lastName: "",
            password: "",
            phoneNumber: "",
            role: "Moderateur",
        },
    });
    
    const [loading, setLoading] = useState(false)

    async function onSubmit(values: z.infer<typeof userSchema>) {
        setLoading(true);
        const formData = new FormData();
        formData.append("firstName", values.firstName); // Append first name
        formData.append("lastName", values.lastName);   // Append last name
        formData.append("password", values.password);   // Append password
        formData.append("phoneNumber", values.phoneNumber); // Append phone number
        formData.append("role", values.role);  

        try {
            
            const response = await fetch('/api/admins', {
                method: 'POST',
                body: formData,
            });
            if (response.ok) {
                const result = await response.json();
                console.log("🚀 ~ onSubmit ~ result:", result)
                toast.success(
                    'Le moderateur a été mise à jour avec succès'
                );
                router.push('/managingCenter/dashboard/admins');
                router.refresh(); 
            }
        } catch (error) {
            toast.error('Une erreur est survenue');
            console.error('Error submitting form:', error);
        } finally {
            setLoading(false);
        }
    }


    return(
        <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6 w-full">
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
                    name="password"
                    render={({ field }) => (
                        <FormItem>
                            <FormLabel>Mot de passe</FormLabel>
                            <FormControl>
                                <Input type="password" placeholder="Mot de passe" {...field} />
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
                <Button type="submit" className="w-full" disabled={loading}>
                    {loading ? "Création en cours..." : "Créer"}
                </Button>
                <ToastContainer/>
            </form>
        </Form>
    )
}