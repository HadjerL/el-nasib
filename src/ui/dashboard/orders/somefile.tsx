'use client';

import { useEffect, useState } from "react";
import { TWilaya } from "@/drizzle/schema/order/wilaya";
import { TCity } from "@/drizzle/schema/order/city";
import { z } from "zod";
import { useCartStore } from "@/lib/store/use-product-store";
import { toast, ToastContainer } from "react-toastify";
import 'react-toastify/dist/ReactToastify.css';
import InputField from "@/ui/order/order-input-field";
import SelectField from "@/ui/order/order-select-field";
import { Button } from "@/components/ui/button";
import { TOrder } from "@/drizzle/schema/order/order";

// Définir le schéma Zod pour la validation
const algerianPhoneNumberRegex = /^(?:\+213|0)(5|6|7)\d{8}$/;

const cartSchema = z.array(
    z.object({
        id: z.string(),
        quantity: z.number().min(1, "La quantité doit être d'au moins 1"),
        size: z.string().min(1, "La taille est requise").max(255, "La taille est trop longue"),
        color: z.string().min(1, "La couleur est requise").max(255, "La couleur est trop longue"),
    })
);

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
    cart: cartSchema,
});

export default function CreateForm({order}:{
    order?: TOrder
}) {
    const cart = useCartStore(state => state.cart);
    const totalItems = useCartStore(state => state.totalItems);
    const clearCart = useCartStore(state => state.clearCart)
    const [wilayas, setWilayas] = useState<TWilaya[]>([]);
    const [communes, setCommunes] = useState<TCity[]>([]);
    const [formData, setFormData] = useState({
        firstName: order?.firtName || '',
        lastName: order?.lastName || '',
        phoneNumber: order?.phoneNumber || '',
        secondaryPhoneNumber: order?.secondaryPhoneNumber || '',
        wilaya: order?.wilayaCode || '',
        city: order?.cityId || '',
        address: order?.address || '',
        cart: order?.ordersToProducts||[],
    });
    const [errors, setErrors] = useState<Record<string, string>>({});

    useEffect(() => {
        const fetchWilayas = async () => {
            try {
                const response = await fetch("/api/wilayas");
                if (!response.ok) throw new Error("Failed to fetch wilayas.");
                const data = await response.json();
                setWilayas(data);
            } catch (error) {
                console.error("Error fetching wilayas:", error);
                alert("تعذر تحميل قائمة الولايات. يرجى المحاولة لاحقًا.");
            }
        };
        fetchWilayas();
    }, []);

    const handleWilayaChange = async (value: string) => {
        try {
            setFormData({ ...formData, wilaya: value, city: '' });
            const response = await fetch(`/api/cities?wilayaCode=${value}`);
            if (!response.ok) throw new Error("Failed to fetch cities.");
            const data = await response.json();
            setCommunes(data);
        } catch (error) {
            console.error("Error fetching cities:", error);
            alert("تعذر تحميل قائمة البلديات. يرجى المحاولة لاحقًا.");
        }
    };

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            const formWithCart = { ...formData, cart };
            orderSchema.parse(formWithCart);
    
            // Clear errors if validation passes
            setErrors({});
    
            const response = await fetch('/api/orders', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formWithCart),
            });
    
            if (response.ok) {
                toast.success("تم إرسال طلبك بنجاح");
    
                // Clear the form and reset the cart
                setFormData({
                    firstName: '',
                    lastName: '',
                    phoneNumber: '',
                    secondaryPhoneNumber: '',
                    wilaya: '',
                    city: '',
                    address: '',
                    cart: []
                });
                clearCart();
            } else {
                alert("حدث خطأ أثناء إرسال الطلب. يرجى المحاولة مرة أخرى.");
            }
        } catch (error) {
            if (error instanceof z.ZodError) {
                const fieldErrors: Record<string, string> = {};
                error.errors.forEach((err) => {
                    if (err.path[0]) fieldErrors[err.path[0] as string] = err.message;
                });
                setErrors(fieldErrors);
            } else {
                console.error(error);
                alert("حدث خطأ أثناء إرسال الطلب. يرجى المحاولة مرة أخرى.");
            }
        }
    };

    return (
        <div className="">
            <ToastContainer/>
            {
                totalItems && (
                    <div>
                        <form onSubmit={handleSubmit}>
                            <fieldset>
                            <legend className="text-lg font-semibold mb-2">Products</legend>
                            </fieldset>
                            <fieldset className="mb-6">
                                <legend className="text-lg font-semibold mb-2">Informations personnelles</legend>
                                <InputField id="first-name" label="Prénom" required placeholder="Votre prénom" name="firstName" value={formData.firstName} onChange={handleInputChange} error={errors.firstName} />
                                <InputField id="last-name" label="Nom" required placeholder="Votre nom" name="lastName" value={formData.lastName} onChange={handleInputChange} error={errors.lastName} />
                                <InputField id="phone-number" label="Numéro de téléphone" required placeholder="Votre numéro de téléphone" name="phoneNumber" value={formData.phoneNumber} onChange={handleInputChange} error={errors.phoneNumber} />
                                <InputField id="secondary-phone-number" label="Numéro de téléphone secondaire" placeholder="Autre numéro de téléphone (optionnel)" name="secondaryPhoneNumber" value={formData.secondaryPhoneNumber} onChange={handleInputChange} error={errors.secondaryPhoneNumber} />
                            </fieldset>
                            <fieldset>
                                <legend className="text-lg font-semibold mb-2">Informations de livraison</legend>
                                <SelectField id="wilaya" label="Wilaya" required name="wilaya" options={[ { value: '', label: '_Sélectionnez votre wilaya_' }, ...wilayas.map((wilaya) => ({ value: wilaya.wilayaCode, label: `${wilaya.wilayaCode}- ${wilaya.wilayaName}` })) ]} value={formData.wilaya} handleWilayaChange={ handleWilayaChange } error={errors.wilaya} />
                                <SelectField id="city" label="Commune" required name="city" options={[ { value: '', label: '_Sélectionnez votre commune_' }, ...communes.map((commune) => ({ value: commune.id, label: commune.communeName })) ]} handleChange={handleInputChange} value={formData.city} error={errors.city} />
                                <InputField id="address" label="Adresse" required placeholder="Votre adresse" name="address" value={formData.address} onChange={handleInputChange} error={errors.address} />
                            </fieldset>
                            <Button className="cursor-pointer" type="submit">{"Créer"}</Button>
                            <ToastContainer/>
                        </form>
                    </div>
                )
            }
        </div>
    );
}