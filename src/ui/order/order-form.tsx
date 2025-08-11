'use client';

import { IoSend } from "react-icons/io5";
import SelectField from "@/ui/order/order-select-field";
import InputField from "@/ui/order/order-input-field";
import { useEffect, useState } from "react";
import { TWilaya } from "@/drizzle/schema/order/wilaya";
import { TCity } from "@/drizzle/schema/order/city";
import { z } from "zod";
import { useCartStore } from "@/lib/store/use-product-store";
import { toast, ToastContainer } from "react-toastify";
import 'react-toastify/dist/ReactToastify.css';
import SuccessModel from "./success-model";

// Define the Zod schema for validation
const algerianPhoneNumberRegex = /^(?:\+213|0)(5|6|7)\d{8}$/;

const cartSchema = z.array(
    z.object({
        id: z.string(),
        quantity: z.number().min(1, "الكمية يجب أن تكون 1 أو أكثر"),
        size: z.string().min(1, "الحجم مطلوب").max(255, "الحجم طويل جدًا"),
        color: z.string().min(1, "اللون مطلوب").max(255, "اللون طويل جدًا"),
    })
);

const orderSchema = z.object({
    firstName: z.string().min(1, "الاسم مطلوب").max(225, "الاسم طويل جدًا"),
    lastName: z.string().min(1, "اللقب مطلوب").max(225, "اللقب طويل جدًا"),
    phoneNumber: z.string().regex(algerianPhoneNumberRegex, "رقم الهاتف غير صالح."),
    secondaryPhoneNumber: z
        .string()
        .optional()
        .refine(
            (value) => !value || algerianPhoneNumberRegex.test(value),
            "رقم الهاتف الثانوي غير صالح."
        ),
    wilaya: z.string().min(1, "الرجاء اختيار الولاية"),
    city: z.string().min(1, "الرجاء اختيار البلدية"),
    address: z.string().min(1, "العنوان مطلوب").max(500, "العنوان طويل جدًا"),
    cart: cartSchema, // Validate the cart
});



export default function OrderForm() {
    const cart = useCartStore(state => state.cart);
    const totalItems = useCartStore(state => state.totalItems);
    const clearCart = useCartStore(state => state.clearCart)
    const [wilayas, setWilayas] = useState<TWilaya[]>([]);
    const [communes, setCommunes] = useState<TCity[]>([]);
    const [formData, setFormData] = useState({
        firstName: '',
        lastName: '',
        phoneNumber: '',
        secondaryPhoneNumber: '',
        wilaya: '',
        city: '',
        address: ''
    });
    const [errors, setErrors] = useState<Record<string, string>>({});
    const [isLoadingWilayas, setIsLoadingWilayas] = useState(false);
    const [isLoadingCities, setIsLoadingCities] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [showSuccessModal, setShowSuccessModal] = useState(false);


    useEffect(() => {
        const fetchWilayas = async () => {
            try {
                setIsLoadingWilayas(true);
                const response = await fetch("/api/wilayas");
                if (!response.ok) throw new Error("Failed to fetch wilayas.");
                const data = await response.json();
                setWilayas(data);
                console.log(data);
            } catch (error) {
                console.error("Error fetching wilayas:", error);
                alert("تعذر تحميل قائمة الولايات. يرجى المحاولة لاحقًا.");
            } finally {
                setIsLoadingWilayas(false);
            }
        };
        fetchWilayas();
    }, []);

    const handleWilayaChange = async (value: string) => {
        try {
            setIsLoadingCities(true);
            setFormData({ ...formData, wilaya: value, city: '' });
            const response = await fetch(`/api/cities?wilayaCode=${value}`);
            if (!response.ok) throw new Error("Failed to fetch cities.");
            const data = await response.json();
            setCommunes(data);
        } catch (error) {
            console.error("Error fetching cities:", error);
            toast.error("تعذر تحميل قائمة البلديات. يرجى المحاولة لاحقًا.")
        } finally {
            setIsLoadingCities(false);
        }
    };

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);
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
                setShowSuccessModal(true);
    
                // Clear the form and reset the cart
                setFormData({
                    firstName: '',
                    lastName: '',
                    phoneNumber: '',
                    secondaryPhoneNumber: '',
                    wilaya: '',
                    city: '',
                    address: ''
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
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div className="">
            <ToastContainer />
            <SuccessModel
                showSuccessModal={showSuccessModal}
                setShowSuccessModal={setShowSuccessModal}
            />
            {
                totalItems && (
                    <div>
                        <h2 className="text-lg py-5 text-[var(--dark-red)] font-semibold text-center">
                            إتمام الطلبية
                        </h2>
                        <form className="px-5 sm:px-42" onSubmit={handleSubmit}>
                            {/* Personal Information Section */}
                            <fieldset className="mb-6">
                                <legend className="text-lg font-semibold mb-2">المعلومات الشخصية</legend>
                                <InputField
                                    id="first-name"
                                    label="الاسم"
                                    required
                                    placeholder="اسمك"
                                    name="firstName"
                                    value={formData.firstName}
                                    onChange={handleInputChange}
                                    error={errors.firstName}
                                />
                                <InputField
                                    id="last-name"
                                    label="اللقب"
                                    required
                                    placeholder="لقبك"
                                    name="lastName"
                                    value={formData.lastName}
                                    onChange={handleInputChange}
                                    error={errors.lastName}
                                />
                                <InputField
                                    id="phone-number"
                                    label="رقم الهاتف"
                                    required
                                    placeholder="رقم هاتفك"
                                    name="phoneNumber"
                                    value={formData.phoneNumber}
                                    onChange={handleInputChange}
                                    error={errors.phoneNumber}
                                />
                                <InputField
                                    id="secondary-phone-number"
                                    label="رقم هاتف ثانوي"
                                    placeholder="رقم هاتف آخر (اختياري)"
                                    name="secondaryPhoneNumber"
                                    value={formData.secondaryPhoneNumber}
                                    onChange={handleInputChange}
                                    error={errors.secondaryPhoneNumber}
                                />
                            </fieldset>

                            {/* Shipping Information Section */}
                            <fieldset>
                                <legend className="text-lg font-semibold mb-2">معلومات الشحن</legend>
                                <SelectField
                                    id="wilaya"
                                    label="الولاية"
                                    required
                                    name="wilaya"
                                    options={
                                        isLoadingWilayas
                                            ? [{ value: '', label: '...جارٍ التحميل' }]
                                            : [
                                                { value: '', label: '_اختر ولايتك_' },
                                                ...wilayas.map((wilaya) => ({
                                                    value: wilaya.wilayaCode,
                                                    label: `${wilaya.wilayaCode}- ${wilaya.wilayaName}`
                                                }))
                                            ]
                                    }
                                    value={formData.wilaya}
                                    handleWilayaChange={ handleWilayaChange }
                                    error={errors.wilaya}
                                />
                                <SelectField
                                    id="city"
                                    label="البلدية"
                                    required
                                    name="city"
                                    options={
                                        isLoadingCities
                                            ? [{ value: '', label: '...جارٍ التحميل' }]
                                            : [
                                                { value: '', label: '_اختر بلديتك_' },
                                                ...communes.map((commune) => ({
                                                    value: commune.id,
                                                    label: commune.communeName
                                                }))
                                            ]
                                    }
                                    handleChange={handleInputChange}
                                    value={formData.city}
                                    error={errors.city}
                                />
                                <InputField
                                    id="address"
                                    label="العنوان"
                                    required
                                    placeholder="عنوانك"
                                    name="address"
                                    value={formData.address}
                                    onChange={handleInputChange}
                                    error={errors.address}
                                />
                            </fieldset>
                            <button
                                type="submit"
                                disabled={isSubmitting}
                                className={`
                                    flex flex-row-reverse gap-2 items-center rounded my-4 sm:my-8 justify-center text-center py-3 w-full 
                                    ${isSubmitting ? 'bg-[var(--blue)]/70 cursor-not-allowed' : 'cursor-pointer hover:bg-[var(--blue)]/90'} 
                                    bg-[var(--blue)] text-[var(--light)]
                                `}
                            >
                                {isSubmitting ? (
                                    <span className="animate-pulse">...جاري الإرسال</span>
                                ) : (
                                    <>
                                        <p>إرسال الطلبية</p>
                                        <IoSend />
                                    </>
                                )}
                            </button>
                            
                        </form>
                    </div>
                )
            }
        </div>
    );
}
