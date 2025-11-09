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
import { TProductWithAll } from "@/lib/db/products";
import { Product } from "@/lib/type";
import SuccessModel from "@/ui/order/success-model";
import { TNewWilayaTarif, TWilayaTarif } from "@/drizzle/schema/order/tarifs";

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
    // firstName: z.string().min(1, "الاسم مطلوب").max(225, "الاسم طويل جدًا"),
    // lastName: z.string().min(1, "اللقب مطلوب").max(225, "اللقب طويل جدًا"),
    fullName: z.string().min(1, "الاسم الكامل مطلوب").max(225, "الاسم طويل جدًا"),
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
    color: z.string().min(1, "الرجاء اختيار اللون"),
    size: z.string().optional(),
    quantity: z.number().min(1, "الكمية يجب أن تكون 1 أو أكثر"),
    cart: cartSchema, // Validate the cart
});



export default function OrderForm({
    colors,
    sizes,
    product,
} : {
    colors: string[],
    sizes: string[],
    product: TProductWithAll | undefined,
}) {
    const addTocart = useCartStore(state => state.addToCart);
    const clearCart = useCartStore(state => state.clearCart)
    const [wilayas, setWilayas] = useState<TWilaya[]>([]);
    const [communes, setCommunes] = useState<TCity[]>([]);
    const [deliveryFees, setDeliveryFees] = useState<TNewWilayaTarif>({
        wilayaCode: '',
        tarif: 0,
        tarifStopdesk: 0,
    });
    console.log("🚀 ~ OrderForm ~ deliveryFees:", deliveryFees)
    const [formData, setFormData] = useState({
        // firstName: '',
        // lastName: '',
        fullName: '',
        phoneNumber: '',
        secondaryPhoneNumber: '',
        wilaya: '',
        city: '',
        address: '',
        color: '',
        size: '',
        quantity: 1,
    });
    const [errors, setErrors] = useState<Record<string, string>>({});
    const [isLoadingWilayas, setIsLoadingWilayas] = useState(false);
    const [isLoadingCities, setIsLoadingCities] = useState(false);
    const [isLoadingDeliveryFees, setIsLoadingDeliveryFees] = useState(false)
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [showSuccessModal, setShowSuccessModal] = useState(false);

    const discounts = (product?.productsToDiscounts ?? [])
    .map((discount) => discount.discount)
    .filter((dis) => dis.isActivated);
    const totalDiscount = Math.max(...(discounts.map((d) => d.discount) || [0]), 0);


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
                toast.error("تعذر تحميل قائمة الولايات. يرجى المحاولة لاحقًا.");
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
        try{
            setIsLoadingDeliveryFees(true);
            const response = await fetch(`/api/tarifs?wilayaCode=${value}`);
            if(!response.ok) {
                const error = await response.json();
                throw new Error(error.error + " || status: " + response.status || "Failed to fetch delivery fees.");
            }
            const data:TWilayaTarif = (await response.json()).data;
            setDeliveryFees({
                wilayaCode: data.wilayaCode,
                tarif: data.tarif,
                tarifStopdesk: data.tarifStopdesk,
            });
        } catch (error) {
            console.error("Error fetching delivery fees:", error);
            toast.error(`تعذر تحميل رسوم التوصيل. يرجى المحاولة لاحقًا. ${error}`);
        } finally {
            setIsLoadingDeliveryFees(false);
        }
    };

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);
        try {
            const url = product?.productsToColors?.find(colorRelation => (
                colorRelation.color.name === formData.color
            ))?.images.find(image => (
                image.isMain
            ))?.url || '/products/product-details-ph/main.jpg';


            const productItem :Product = {
                id: product?.id || '',
                name: product?.name || '',
                price: totalDiscount > 0 
                    ? (product?.price ?? 0) - Math.round(((product?.price ?? 0) * totalDiscount) / 100) 
                    : (product?.price ?? 0),
                color: formData.color,
                size: formData.size || "غير محدد",
                discountPercentage: totalDiscount,
                brand: product?.brand?.name || '',
                thumbnail: url,
            }
            addTocart(productItem, Number(formData.quantity));
            const cart = useCartStore.getState().cart;
            const formWithCart = { ...formData, cart };
            console.log("🚀 ~ handleSubmit ~ formWithCart:", formWithCart)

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
                    // firstName: '',
                    // lastName: '',
                    fullName: '',
                    phoneNumber: '',
                    secondaryPhoneNumber: '',
                    wilaya: '',
                    city: '',
                    address: '',
                    color: '',
                    size: '',
                    quantity: 1,
                });
                clearCart();
            } else {
                alert("حدث خطأ أثناء إرسال الطلب. يرجى المحاولة مرة أخرى.");
            }
        } catch (error) {
            console.error("Error during form submission:", error);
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

    const discountedPrice =
    totalDiscount > 0
        ? (product?.price ?? 0) - Math.round(((product?.price ?? 0) * totalDiscount) / 100)
        : (product?.price ?? 0);

    const totalPrice = discountedPrice * formData.quantity;

    const handleQuantityIncrease = () => {
        setFormData((prevData) => ({
            ...prevData,
            quantity: prevData.quantity + 1,
        }));
    }

    const handleQuantityDecrease = () => {
        setFormData((prevData) => ({
            ...prevData,
            quantity: Math.max(1, prevData.quantity - 1),
        }));
    }

    return (
        <div className="">
            <ToastContainer />
            <SuccessModel
                showSuccessModal={showSuccessModal}
                setShowSuccessModal={setShowSuccessModal}
            />


            <div>
                <form className="" onSubmit={handleSubmit}>
                    {/* Personal Information Section */}
                    <fieldset className="mb-6">
                        <legend className="text-lg font-semibold mb-2">المعلومات الشخصية</legend>
                        <div className="grid grid-cols-2 gap-4">
                            <InputField
                                id="full-name"
                                label="الاسم الكامل"
                                required
                                placeholder="اسمك الكامل"
                                name="fullName"
                                value={formData.fullName}
                                onChange={handleInputChange}
                                error={errors.fullName}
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
                        </div>
                    </fieldset>
                    {/* Shipping Information Section */}
                    <fieldset>
                        <legend className="text-lg font-semibold mb-2">معلومات الشحن</legend>
                        <div className="grid grid-cols-2 gap-4">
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
                        </div>
                    </fieldset>
                    <fieldset className="mb-6">
                        <legend className="text-lg font-semibold mb-2">معلومات إضافية</legend>
                        <div className="grid grid-cols-2 gap-4">
                            <SelectField
                                id="color"
                                label="اللون"
                                required
                                name="color"
                                options={[
                                    ...[{ value: '', label: '_اختر اللون_' }],
                                    ...colors.map(color => ({value:color, label:color}))
                                ]}
                                handleChange={handleInputChange}
                                value={formData.color}
                                error={errors.color}
                            />
                            {
                                sizes.length > 0 && (
                                    <SelectField
                                        id="size"
                                        label="المقاس"
                                        required
                                        name="size"
                                        options={[
                                            ...[{ value: '', label: '_اختر المقاس_' }],
                                            ...sizes.map(size => ({ value: size, label: size }))
                                        ]}
                                        handleChange={handleInputChange}
                                        value={formData.size}
                                        error={errors.size}
                                    />
                                )
                            }
                            <div className="flex flex-row gap-1 items-center justify-center w-full">
                                <button
                                    onClick={handleQuantityDecrease}
                                    className=" 
                                        text-2xl font-thin cursor-pointer border text-center 
                                        max-w-8 min-w-8 bg-[var(--text)]/10 text-[var(--text)]/80
                                        border-[var(--text)]/70 mt-3 py-1 rounded sm:max-w-12 sm:min-w-12
                                    "
                                    type="button"
                                >-</button>
                                <InputField
                                    id="quantity"
                                    label="الكمية"
                                    required
                                    placeholder="أدخل الكمية"
                                    name="quantity"
                                    value={String(formData.quantity)}
                                    onChange={
                                        (e) => {
                                            const value = Math.max(1, Number(e.target.value));
                                            setFormData({ ...formData, quantity: value });
                                        }
                                    }
                                    error={errors.quantity}
                                    type="number"
                                    
                                />
                                <button 
                                    onClick={handleQuantityIncrease}
                                    className="
                                        text-2xl font-thin cursor-pointer border text-center 
                                        max-w-8 min-w-8 bg-[var(--text)]/10 text-[var(--text)]/80
                                        border-[var(--text)]/70 mt-3 py-1 rounded sm:max-w-12 sm:min-w-12
                                    "
                                    type="button"
                                >+</button>
                            </div>
                        </div>
                    </fieldset>
                    <div className="bg-[var(--light)]/80 dark:bg-[#111827] rounded-lg p-4 border border-gray-200 dark:border-gray-700 shadow-sm">
                        <h3 className="text-lg font-semibold mb-3">ملخص الطلب</h3>

                        <div className="grid grid-cols-2 gap-2 text-sm mb-2">
                            <span className="text-gray-600">سعر الوحدة</span>
                            <span className="text-right font-medium">{discountedPrice.toLocaleString()} د.ج</span>

                            {totalDiscount > 0 && (
                                <>
                                    <span className="text-gray-600">الخصم</span>
                                    <span className="text-right text-[var(--dark-red)] font-medium">-{totalDiscount}%</span>
                                </>
                            )}

                            <span className="text-gray-600">الكمية</span>
                            <span className="text-right font-medium">{formData.quantity}</span>
                        </div>

                        <div className="flex items-center justify-between border-t pt-3 mt-2">
                            <span className="text-sm font-semibold">المجموع الفرعي <span className="text-sm font-light">(بدون رسوم التوصيل)</span></span>
                            <span className="text-lg font-bold text-[var(--dark-red)]">{totalPrice.toLocaleString()} د.ج</span>
                        </div>

                        <div className="mt-3 p-3 rounded-md bg-white/60 dark:bg-gray-900 border border-dashed">
                            <h4 className="text-sm font-semibold mb-2">رسوم التوصيل</h4>

                            {isLoadingDeliveryFees ? (
                                <p className="text-sm text-gray-500">...جارٍ تحميل رسوم التوصيل</p>
                            ) : !deliveryFees || !deliveryFees.wilayaCode ? (
                                <p className="text-sm text-gray-500">اختر الولاية لمعرفة رسوم التوصيل</p>
                            ) : (
                                <div className="flex justify-between items-center text-sm">
                                    <div>
                                        <div className="text-gray-500">توصيل لباب المنزل</div>
                                    </div>
                                    <div className="text-right">
                                        <div className="text-xs text-gray-500">{deliveryFees.tarif.toLocaleString()} د.ج</div>
                                    </div>
                                </div>
                            )}
                        </div>

                        <div className="mt-4 border-t pt-3 flex items-center justify-between">
                            <span className="text-base font-semibold">المجموع النهائي <span className="text-sm font-light">(مع رسوم التوصيل)</span></span>
                            <span className="text-xl font-bold text-[var(--dark-red)]">
                                {isLoadingDeliveryFees || !deliveryFees.wilayaCode
                                    ? `${totalPrice.toLocaleString()} د.ج`
                                    : `${(totalPrice + deliveryFees.tarif).toLocaleString()} د.ج`}
                            </span>
                        </div>
                    </div>
                    <button
                        type="submit"
                        disabled={isSubmitting}
                        className={`
                            flex flex-row-reverse gap-2 items-center rounded my-4 sm:my-8 justify-center text-center py-3 w-full 
                            ${isSubmitting ? 'bg-[var(--blue)]/70 cursor-not-allowed' : 'cursor-pointer hover:bg-[var(--blue)]/90'} 
                            bg-[var(--blue)] text-[var(--light)]
                        `}
                    >

                        {
                            isSubmitting ? (
                                <span className="animate-pulse">...جاري الإرسال</span>
                            ) : (
                                <>
                                    <p>إرسال الطلبية</p>
                                    <IoSend />
                                </>
                            ) 
                        }
                    </button>
                </form>
            </div>
        </div>
    );
}
