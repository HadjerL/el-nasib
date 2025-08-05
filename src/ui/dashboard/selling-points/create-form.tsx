'use client'

import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { TSellingPoint } from "@/drizzle/schema/store/selling-points";
import { toast, ToastContainer } from "react-toastify";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/button";
import 'react-toastify/dist/ReactToastify.css';
import { Input } from "@/components/ui/input";
import { useRouter } from 'next/navigation';
import { useForm } from "react-hook-form";
import { useState } from "react";
import { z } from "zod"

const algerianPhoneNumberRegex = /^(?:\+213|0)(5|6|7)\d{8}$/;

const sellingPointSchema = z.object({
    name: z.string()
        .min(1, "Le nom est requis.") 
        .max(255, "Le nom ne peut pas dépasser 255 caractères."), 
    location: z.string()
        .min(1, "L'emplacement est requis.") 
        .max(255, "L'emplacement ne peut pas dépasser 255 caractères."),
    gmUrl: z.string()
        .url("Veuillez fournir une URL valide pour Google Maps.")
        .max(500, "L'URL de Google Maps ne peut pas dépasser 500 caractères.") 
        .nonempty("L'URL de Google Maps est requise."), 
    phoneNumber: z.string()
        .regex(algerianPhoneNumberRegex, "Veuillez fournir un numéro de téléphone valide.")
        .optional(), 
    email: z.string()
        .email("Veuillez fournir une adresse e-mail valide.") 
        .optional(), 
});

export default function CreateForm({sellingPoint}: {
    sellingPoint?: TSellingPoint
}){
    const router = useRouter();
    const [previewUrl, setPreviewUrl] = useState<string | null>(sellingPoint?.gmUrl || null);

    const form = useForm<z.infer<typeof sellingPointSchema>>({
        resolver: zodResolver(sellingPointSchema),
        defaultValues: {
            name: sellingPoint?.name || "",
            location: sellingPoint?.location || "",
            gmUrl: sellingPoint?.gmUrl || "",
            phoneNumber: sellingPoint?.phoneNumber || "",
            email: sellingPoint?.email || "", 
        },
    });

    const [loading, setLoading] = useState(false);

    async function onSubmit(values: z.infer<typeof sellingPointSchema>) {
        setLoading(true);

        const formData = new FormData();
        formData.append('name', values.name);
        formData.append('location', values.location);
        formData.append('gmUrl', values.gmUrl);
        formData.append('phoneNumber', values.phoneNumber || '');
        formData.append('email', values.email || '');
        
        try {
            const url = sellingPoint 
                ? `/api/selling-points/${sellingPoint.id}`
                : '/api/selling-points';

            const method = sellingPoint ? 'PUT' : 'POST';

            const response = await fetch(url, {
                method,
                body: formData,
            });
            
            if (response.ok) {
                const result = await response.json();
                console.log("🚀 ~ onSubmit ~ result:", result)
                toast.success(
                    sellingPoint 
                        ? 'Le point de vente a été mis à jour avec succès'
                        : 'Le point de vente a été créé avec succès'
                );
                if (!sellingPoint) {
                    form.reset();
                    setPreviewUrl(null);
                }
                router.push('/managingCenter/dashboard/selling-points');
                router.refresh();
            } else {
                const error = await response.json()
                throw new Error(`Request failed: ${error.error}`);
            }
        } catch (error) {
            let errorMessage = 'Une erreur est survenue';
            
            if (error instanceof Error) {
                errorMessage = error.message;
            } else if (typeof error === 'string') {
                errorMessage = error;
            }
        
            toast.error(errorMessage, {
                autoClose: 5000,
                closeOnClick: true,
                pauseOnHover: true,
            });
            
            console.error('Error submitting form:', error);
        } finally {
            setLoading(false)
        }
    }

    const handleGmUrlChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const url = e.target.value;
        setPreviewUrl(url);
        form.setValue('gmUrl', url);
    };

    return(
        <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6 w-full">
                <FormField
                    control={form.control}
                    name="name"
                    render={({ field }) => (
                        <FormItem>
                            <FormLabel>Nom de point de vente</FormLabel>
                            <FormControl>
                                <Input type="text" placeholder="Nom de point de vente" {...field} />
                            </FormControl>
                            <FormMessage/>
                        </FormItem>
                    )}
                />
                <FormField
                    control={form.control}
                    name="location"
                    render={({ field }) => (
                        <FormItem>
                            <FormLabel>La localisation de point de vente</FormLabel>
                            <FormControl>
                                <Input type="text" placeholder="La localisation de point de vente" {...field} />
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
                            <FormLabel>Le numéro de point de vente</FormLabel>
                            <FormControl>
                                <Input type="tel" placeholder="Le numéro de point de vente" {...field} />
                            </FormControl>
                            <FormMessage/>
                        </FormItem>
                    )}
                />
                <FormField
                    control={form.control}
                    name="email"
                    render={({ field }) => (
                        <FormItem>
                            <FormLabel>Email de point de vente</FormLabel>
                            <FormControl>
                                <Input type="email" placeholder="L'Email de point de vente" {...field} />
                            </FormControl>
                            <FormMessage/>
                        </FormItem>
                    )}
                />
                <FormField
                    control={form.control}
                    name="gmUrl"
                    render={({ field }) => (
                        <FormItem>
                            <FormLabel>Le lien de localisation de point de vente</FormLabel>
                            <FormControl>
                                <div className="flex flex-col gap-4">
                                    <Input 
                                        placeholder="Le lien de localisation de point de vente"
                                        type="url" 
                                        {...field}
                                        onChange={(e) => {
                                            field.onChange(e);
                                            handleGmUrlChange(e);
                                        }}
                                    />
                                    {previewUrl && (
                                        <div className="relative w-full h-64">
                                            <iframe
                                                src={previewUrl}
                                                width="100%"
                                                height="100%"
                                                allowFullScreen
                                                loading="lazy"
                                                referrerPolicy="no-referrer-when-downgrade"
                                                className="border-0 rounded-lg"
                                            />
                                        </div>
                                    )}
                                </div>
                            </FormControl>
                            <FormMessage/>
                        </FormItem>
                    )}
                />
                <Button className="cursor-pointer" type="submit" disabled={loading}>
                    {
                        !sellingPoint ?
                        loading ? "Création en cours..." : "Créer" 
                        : loading ? "Modification en cours..." : "Modifier"
                    }
                </Button>
                <ToastContainer/>
            </form>
        </Form>
    )
}