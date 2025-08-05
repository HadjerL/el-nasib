'use client'

import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { TWilaya } from "@/drizzle/schema/order/wilaya";
import { toast, ToastContainer } from "react-toastify";
import { zodResolver } from "@hookform/resolvers/zod";
import { TOrder } from "@/drizzle/schema/order/order";
import { TCity } from "@/drizzle/schema/order/city";
import { Button } from "@/components/ui/button";
import 'react-toastify/dist/ReactToastify.css';
import { Input } from "@/components/ui/input";
import { useRouter } from 'next/navigation';
import { useForm } from "react-hook-form";
import { z } from "zod"
import { useState } from "react";
import { SelectionField } from "../products/selection-field";
import AddProductForm, { productAttr } from "./add-product-form";
import { TProductColor } from "@/drizzle/schema/product/product-colors";
import { TProductSize } from "@/drizzle/schema/product/product-sizes";
import { TProductWithImages } from "@/lib/db/products";

const algerianPhoneNumberRegex = /^(?:\+213|0)(5|6|7)\d{8}$/;

export const productsSchema = z.object({
    id: z.string().min(1, 'Le nom de produit est requis'),
    quantity: z.number().min(1, "La quantité doit être d'au moins 1"),
    size: z.string().min(1, "La taille est requise").max(255, "La taille est trop longue"),
    color: z.string().min(1, "La couleur est requise").max(255, "La couleur est trop longue"),
});

const orderSchema = z.object({
    firstName: z.string().min(1, "Le prénom est requis").max(225, "Le prénom est trop long"),
    lastName: z.string().min(1, "Le nom est requis").max(225, "Le nom est trop long"),
    phoneNumber: z.string().regex(algerianPhoneNumberRegex, "Numéro de téléphone invalide."),
    secondaryPhoneNumber: z
        .string()
        .optional()
        .refine(
            (value) => !value || algerianPhoneNumberRegex.test(value),
            "Numéro de téléphone secondaire invalide."
        ),
    wilaya: z.string().min(1, "Veuillez choisir une wilaya"),
    city: z.string().min(1, "Veuillez choisir une commune"),
    address: z.string().min(1, "L'adresse est requise").max(500, "L'adresse est trop longue"),
});


export default function CreateForm({
    order,
    wilayas,
    colors,
    sizes,
    products,
}:{
    order?: TOrder,
    wilayas: TWilaya[],
    colors: TProductColor[],
    sizes: TProductSize[],
    products: TProductWithImages,
}){
    const initialSelectedProduct= order?.ordersToProducts.map(orderRelation => {
        const discounts = (orderRelation.product?.productsToDiscounts ?? [])
            .map((discount) => discount.discount)
            .filter((dis) => dis.isActivated);
    
        const totalDiscount = Math.max(...(discounts.map((d) => d.discount) || [0]), 0);
        return {
            id: orderRelation.productId,
            quantity: orderRelation.quantity,
            size: orderRelation.size,
            color: orderRelation.color,
            price: orderRelation.product?.price || 0,
            discountPercentage: totalDiscount,
        }
    })

    const router = useRouter();
    const [communes, setCommunes] = useState<TCity[]>([]);
    const [selectedProducts, setSelectedProducts] =useState<productAttr[]>(initialSelectedProduct || [])
    const [loading, setLoading] =useState(false)

    const form = useForm<z.infer<typeof orderSchema>>({
        resolver: zodResolver(orderSchema),
        defaultValues: {
            firstName: order?.firtName || "",
            lastName: order?.lastName || "",
            phoneNumber: order?.phoneNumber || "",
            secondaryPhoneNumber: order?.secondaryPhoneNumber || "",
            wilaya: order?.wilayaCode || "",
            city: order?.cityId || "",
            address: order?.address || "",
        },
    });

    async function onSubmit(values: z.infer<typeof orderSchema>) {
        setLoading(true)

        const orderData = {
            ...values,
            cart: selectedProducts
        };
        console.log("🚀 ~ onSubmit ~ orderData:", orderData)

        try {
            const url = order 
                ? `/api/orders/${order.id}`
                : '/api/orders';

            const method = order ? 'PUT' : 'POST';

            const response = await fetch(url, {
                method,
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(orderData),
            });

            if (response.ok) {
                const result = await response.json();
                console.log("🚀 ~ onSubmit ~ result:", result)
                toast.success(
                    order 
                        ? 'La commande a été mise à jour avec succès'
                        : 'La commande a été créée avec succès'
                );
                if (!order) {
                    form.reset();
                }
                router.push('/managingCenter/dashboard/orders');
                router.refresh(); // Refresh the page to show changes
            }
        } catch (error) {
            toast.error('Une erreur est survenue');
            console.error('Error submitting form:', error);
        } finally {
            setLoading(false)
        }
    }
    
    const handleWilayaChange = async (value: string) => {
        try {
            const response = await fetch(`/api/cities?wilayaCode=${value}`);
            if (!response.ok) throw new Error("Failed to fetch cities.");
            const data = await response.json();
            setCommunes(data);
            form.setValue('city', '');
        } catch (error) {
            console.error("Error fetching cities:", error);
        }
    }


    return(
        <div className="space-y-6">
            <AddProductForm setSelectedProducts={setSelectedProducts} selectedProducts={selectedProducts} initialSelectedProduct={initialSelectedProduct || []} products={products} sizes={sizes} colors={colors}/>
            {
                selectedProducts.length > 0 ? (
                    <Form {...form}>
                        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6 w-full">
                            <fieldset className="space-y-6">
                            <legend className="text-lg font-semibold mb-2">Informations personnelles</legend>
                                <FormField
                                    control={form.control}
                                    name="lastName"
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormLabel>Nom</FormLabel>
                                            <FormControl>
                                                <Input placeholder="Nom" {...field} />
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
                                                <Input placeholder="Déscription de la catégorie" {...field} />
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
                                                <Input placeholder="Numéro de téléphone" {...field} />
                                            </FormControl>
                                            <FormMessage/>
                                        </FormItem>
                                    )}
                                />
                                <FormField
                                    control={form.control}
                                    name="secondaryPhoneNumber"
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormLabel>Numéro de téléphone secondaire</FormLabel>
                                            <FormControl>
                                                <Input placeholder="Numéro de téléphone secondaire" {...field} />
                                            </FormControl>
                                            <FormMessage/>
                                        </FormItem>
                                    )}
                                />
                            </fieldset>
                            <fieldset className="space-y-6">
                                <legend className="text-lg font-semibold mb-2">Informations de livraison</legend>
                                <FormField
                                    control={form.control}
                                    name="wilaya"
                                    render={({field}) => (
                                        <SelectionField
                                            label="Wilaya"
                                            placeholder="Séléctioner une Wilaya"
                                            value={field.value || ''}
                                            onChange={(value)=>{
                                                handleWilayaChange(value.split('-')[0])
                                                field.onChange(value)
                                            }}
                                            options={wilayas.map(wilaya => ({
                                                id: wilaya.wilayaCode, 
                                                name: `${wilaya.wilayaCode}-${wilaya.wilayaNameAscii}`
                                            }))}
                                            selectedOptions={[]}
                                        />
                                    )}
                                />
                                <FormField
                                    control={form.control}
                                    name="city"
                                    render={({field}) => (
                                        <SelectionField
                                            label="Commune"
                                            placeholder="Séléctioner une commune"
                                            value={field.value || ''}
                                            onChange={field.onChange}
                                            options={communes.map((commune) => ({
                                                id: commune.id,
                                                name: commune.communeNameAscii
                                            }))}
                                            selectedOptions={[]}
                                        />
                                    )}
                                />
                                <FormField
                                    control={form.control}
                                    name="address"
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormLabel>Addresse</FormLabel>
                                            <FormControl>
                                                <Input placeholder="Addresse" {...field} />
                                            </FormControl>
                                            <FormMessage/>
                                        </FormItem>
                                    )}
                                />
                            </fieldset>
                            <Button className="cursor-pointer" type="submit" disabled={loading}>
                                {!order ?
                                loading ? "Création en cours...": "Créer" 
                                : loading ? "Modification en cours..." : "Modifier"}
                            </Button>
                            <ToastContainer/>
                        </form>
                    </Form>
                ): (
                    <p>Ajouter des produits pour créer une commande</p>
                )
            }
        </div>
    )
}