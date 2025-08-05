'use client'

import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { TProductColor } from "@/drizzle/schema/product/product-colors";
import { toast, ToastContainer } from "react-toastify";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/button";
import 'react-toastify/dist/ReactToastify.css';
import { Input } from "@/components/ui/input";
import { useRouter } from 'next/navigation';
import { useForm } from "react-hook-form";
import { z } from "zod"
import { useState } from "react";


const colorSchema = z.object({
    name: z.string()
        .min(1, "Le nom est requis.")
        .max(255, "Le nom ne peut pas dépasser 255 caractères."),
});


export default function CreateForm({color}:{
    color?: TProductColor
}){

    const router = useRouter();
    const form = useForm<z.infer<typeof colorSchema>>({
        resolver: zodResolver(colorSchema),
        defaultValues: {
            name: color?.name || "",
        },
    });

    const [loading, setLoading] = useState(false)

    async function onSubmit(values: z.infer<typeof colorSchema>) {
        setLoading(true);

        const formData = new FormData();
        formData.append('name', values.name);

        try {
            const url = color 
                ? `/api/colors/${color.id}`
                : '/api/colors';
            
            const method = color ? 'PUT' : 'POST';
            
            const response = await fetch(url, {
                method,
                body: formData,
            });
            if (response.ok) {
                const result = await response.json();
                console.log("🚀 ~ onSubmit ~ result:", result)
                toast.success(
                    color 
                        ? 'La couleur a été mise à jour avec succès'
                        : 'La couleur a été créée avec succès'
                );
                if (!color) {
                    form.reset();
                }
                router.push('/managingCenter/dashboard/colors');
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
                    name="name"
                    render={({ field }) => (
                        <FormItem>
                            <FormLabel>Nom de la coleur</FormLabel>
                            <FormControl>
                                <Input placeholder="Nom de la coleur" {...field} />
                            </FormControl>
                            <FormMessage/>
                        </FormItem>
                    )}
                />
                <Button className="cursor-pointer" type="submit" disabled={loading}>
                    {
                        !color ?
                        loading ? "Création en cours..." : "Créer" 
                        : loading? "Modification en cours..." : "Modifier"
                    }
                </Button>
                <ToastContainer/>
            </form>
        </Form>
    )
}