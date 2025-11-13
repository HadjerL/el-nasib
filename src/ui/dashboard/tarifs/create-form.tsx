'use client'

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
import { TWilayaTarif } from "@/drizzle/schema/order/tarifs";


const tarifSchema = z.object({
    tarif: z.number()
        .min(0, "Le tarif doit être au moins 0."),
});


export default function CreateForm({tarif}:{
    tarif?: TWilayaTarif
}){

    const router = useRouter();
    const form = useForm<z.infer<typeof tarifSchema>>({
        resolver: zodResolver(tarifSchema),
        defaultValues: {
            tarif: tarif?.tarif || 0,
        },
    });

    const [loading, setLoading] = useState(false)

    async function onSubmit(values: z.infer<typeof tarifSchema>) {
        setLoading(true);

        const formData = new FormData();
        formData.append('tarif', values.tarif.toString());

        try {
            const url = tarif 
                ? `/api/tarifs/${tarif.id}`
                : '/api/tarifs';
            
            const method = tarif ? 'PUT' : 'POST';
            
            const response = await fetch(url, {
                method,
                body: formData,
            });
            if (response.ok) {
                const result = await response.json();
                console.log("🚀 ~ onSubmit ~ result:", result)
                toast.success(
                    tarif 
                        ? 'Le tarif a été mis à jour avec succès'
                        : 'Le tarif a été créé avec succès'
                );
                if (!tarif) {
                    form.reset();
                }
                router.push('/managingCenter/dashboard/tarifs');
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
                    name="tarif"
                    render={({ field }) => (
                        <FormItem>
                            <FormLabel>Tarif de la wilaya {tarif?.wilaya.wilayaNameAscii}</FormLabel>
                            <FormControl>
                                <Input 
                                    type="number"
                                    min={0}
                                    placeholder="Tarif de la wilaya" {...field} 
                                    value={field.value || ''}
                                    onChange={(e) => field.onChange(Number(e.target.value))}
                                />
                            </FormControl>
                            <FormMessage/>
                        </FormItem>
                    )}
                />
                <Button className="cursor-pointer" type="submit" disabled={loading}>
                    {
                        !tarif ?
                        loading ? "Création en cours..." : "Créer" 
                        : loading? "Modification en cours..." : "Modifier"
                    }
                </Button>
                <ToastContainer/>
            </form>
        </Form>
    )
}