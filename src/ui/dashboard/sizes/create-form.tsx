'use client'

import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { TProductSize } from "@/drizzle/schema/product/product-sizes";
import { toast, ToastContainer } from "react-toastify";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/button";
import 'react-toastify/dist/ReactToastify.css';
import { Input } from "@/components/ui/input";
import { useRouter } from 'next/navigation';
import { useForm } from "react-hook-form";
import { z } from "zod"
import { useState } from "react";


const sizeSchema = z.object({
    name: z.string()
        .min(1, "Le nom est requis.")
        .max(255, "Le nom ne peut pas dépasser 255 caractères."),
});


export default function CreateForm({
    group,
    size
}:{
    group: string,
    size?: TProductSize
}){

    const router = useRouter();
    const form = useForm<z.infer<typeof sizeSchema>>({
        resolver: zodResolver(sizeSchema),
        defaultValues: {
            name: size?.name || "",
        },
    });

    const [loading, setLoading] = useState(false);

    async function onSubmit(values: z.infer<typeof sizeSchema>) {
        setLoading(true);

        const formData = new FormData();
        formData.append('name', values.name);
        formData.append('sizeGroupId', group);

        try {
            const url = size 
                ? `/api/sizes/${size.id}`
                : '/api/sizes';
            
            const method = size ? 'PUT' : 'POST';
            
            const response = await fetch(url, {
                method,
                body: formData,
            });
            if (response.ok) {
                const result = await response.json();
                console.log("🚀 ~ onSubmit ~ result:", result)
                toast.success(
                    size 
                        ? 'La taille a été mise à jour avec succès'
                        : 'La taille a été créée avec succès'
                );
                if (!size) {
                    form.reset();
                }
                router.push(`/managingCenter/dashboard/size-groups/${group}/sizes`);
                router.refresh(); 
            }
        } catch (error) {
            toast.error('Une erreur est survenue');
            console.error('Error submitting form:', error);
        } finally {
            setLoading(false)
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
                            <FormLabel>Nom de la taille</FormLabel>
                            <FormControl>
                                <Input placeholder="Nom de la taille" {...field} />
                            </FormControl>
                            <FormMessage/>
                        </FormItem>
                    )}
                />
                <Button className="cursor-pointer" type="submit" disabled={loading}>
                    {
                        !size ?
                        loading ? "Création en cours..." : "Créer" 
                        : loading ? "Modification en cours..." : "Modifier"
                    }
                </Button>
                <ToastContainer/>
            </form>
        </Form>
    )
}