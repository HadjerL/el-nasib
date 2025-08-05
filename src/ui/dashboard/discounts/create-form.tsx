'use client'

import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { TProductDiscount } from "@/drizzle/schema/product/product-discounts";
import { RadioGroupItem } from "@/components/ui/radio-group";
import { RadioGroup } from "@radix-ui/react-radio-group";
import { toast, ToastContainer } from "react-toastify";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/button";
import 'react-toastify/dist/ReactToastify.css';
import { Input } from "@/components/ui/input";
import { useRouter } from 'next/navigation';
import { useForm } from "react-hook-form";
import { z } from "zod"
import { useState } from "react";


const discountSchema = z.object({
    discount: z.number()
        .min(1, "La remise doit être au moins 1.")
        .max(100, "La remise ne peut pas dépasser 100."),
    isActivated: z.boolean(),
});



export default function CreateForm({discount}:{
    discount?: TProductDiscount
}){

    const router = useRouter();
    const form = useForm<z.infer<typeof discountSchema>>({
        resolver: zodResolver(discountSchema),
        defaultValues: {
            discount: discount?.discount ? Number(discount.discount) : undefined,
            isActivated: discount?.isActivated || false
        },
    });

    const [loading, setLoading] = useState(false);

    async function onSubmit(values: z.infer<typeof discountSchema>) {
        setLoading(true);

        const formData = new FormData();
        formData.append('name', String(values.discount));
        formData.append('isActivated', String(values.isActivated));

        try {
            const url = discount 
                ? `/api/discounts/${discount.id}`
                : '/api/discounts';
            
            const method = discount ? 'PUT' : 'POST';
            
            const response = await fetch(url, {
                method,
                body: formData,
            });
            if (response.ok) {
                const result = await response.json();
                console.log("🚀 ~ onSubmit ~ result:", result)
                toast.success(
                    discount 
                        ? 'La promotion a été mise à jour avec succès'
                        : 'La promotion a été créée avec succès'
                );
                if (!discount) {
                    form.reset();
                }
                router.push('/managingCenter/dashboard/discounts');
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
                    name="discount"
                    render={({ field }) => (
                        <FormItem>
                            <FormLabel>Le mantant de la promotion(%)</FormLabel>
                            <FormControl>
                                <Input 
                                    type="number" 
                                    min={0} 
                                    max={100}  
                                    placeholder="Le mantant de la promotion" {...field}
                                    value={field.value || ''}
                                    onChange={(e) => field.onChange(Number(e.target.value))}
                                />
                            </FormControl>
                            <FormMessage/>
                        </FormItem>
                    )}
                />
                <FormField
                    control={form.control}
                    name="isActivated"
                    render={({ field }) => (
                        <FormItem className="space-y-3">
                            <FormLabel>Statut de la promotion</FormLabel>
                            <FormControl>
                                <RadioGroup
                                    value={field.value ? "Active" : "Non-Active"}
                                    onValueChange={(value) => {
                                        const isActive = value === 'Active';
                                        field.onChange(isActive);
                                    }}
                                    className="flex flex-col space-y-1"
                                >
                                    <FormItem className="flex items-center space-x-3 space-y-0">
                                        <FormControl>
                                            <RadioGroupItem value="Active" />
                                        </FormControl>
                                        <FormLabel className="font-normal">
                                            Active
                                        </FormLabel>
                                    </FormItem>
                                    <FormItem className="flex items-center space-x-3 space-y-0">
                                        <FormControl>
                                            <RadioGroupItem value="Non-Active" />
                                        </FormControl>
                                        <FormLabel className="font-normal">
                                            Non-Active
                                        </FormLabel>
                                    </FormItem>
                                </RadioGroup>
                            </FormControl>
                            <FormMessage />
                        </FormItem>
                    )}
                />

                <Button className="cursor-pointer" type="submit" disabled={loading}>
                    {
                        !discount ?
                        loading ? "Création en cours..." : "Créer" 
                        : loading ? "Modification en cours..." : "Modifier"
                    }
                </Button>
                <ToastContainer/>
            </form>
        </Form>
    )
}