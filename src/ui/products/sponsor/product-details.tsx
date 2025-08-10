import { Dispatch, SetStateAction, useRef, useState } from "react";
import { useCartStore } from "@/lib/store/use-product-store";
import { ToastContainer, toast } from 'react-toastify';
import { TProductWithAll } from "@/lib/db/products";
import 'react-toastify/dist/ReactToastify.css';
import { Product } from "@/lib/type";
import Image from "next/image";
import Link from "next/link";
import OrderForm from "@/ui/products/sponsor/order-form";

export type TColors = { colorName: string; url: string; isActive: boolean }[];

export default function ProductDetails(props: { 
        product: TProductWithAll | undefined,
        colors: TColors,
        setColors: React.Dispatch<React.SetStateAction<TColors>>,
        setImages: Dispatch<SetStateAction<{
            url: string;
            isActive: boolean;
        }[]>>
    }
){
    
    const { product, setImages, setColors, colors } = props;
    const [quantity, setQuantity] = useState<number>(1);
    const quantityInputRef = useRef<HTMLInputElement>(null);
    const [errorMessage, setErrorMessage] = useState<string>("");
    
    // Ensure discounts is always an array
    const discounts = (product?.productsToDiscounts ?? [])
    .map((discount) => discount.discount)
    .filter((dis) => dis.isActivated);
    
    const totalDiscount = Math.max(...(discounts.map((d) => d.discount) || [0]), 0);
    
    const addToCart = useCartStore(state => state.addToCart);
    const toggleDrawer = useCartStore(state => state.toggleDrawer);

    const getSelectedColor = () => {
        return colors.filter(color => color.isActive).map(color => color.colorName);
    };

    const getSelectedSize = () => {
        // If product has no sizes, return a default value
        if (!product?.productsToSizes || product.productsToSizes.length === 0) {
            return "غير محدد";
        }
        
        const sizeSelect = document.getElementById("size") as HTMLSelectElement;
        return sizeSelect?.value || '';
    };

    const handleAddToShoppingBag = () => {
        const selectedColor = getSelectedColor()[0];
        const selectedSize = getSelectedSize();

        if (!selectedColor) {
            setErrorMessage("يرجى اختيار اللون.");
            return;
        }

        if (!selectedSize) {
            setErrorMessage("يرجى اختيار المقاس.");
            return;
        }

        setErrorMessage(""); // Clear error message

        const url = product?.productsToColors?.find(colorRelation => (
            colorRelation.color.name === selectedColor
        ))?.images.find(image => (
            image.isMain
        ))?.url || '/products/product-details-ph/main.jpg';

        const productItem: Product = {
            id: product?.id || '',
            name: product?.name || '',
            price: totalDiscount > 0 
                ? (product?.price ?? 0) - Math.round(((product?.price ?? 0) * totalDiscount) / 100) 
                : (product?.price ?? 0),
            color: selectedColor,
            size: selectedSize,
            discountPercentage: totalDiscount,
            brand: product?.brand.name || '',
            thumbnail: url,
        };
        addToCart(productItem, quantity);
        toast.success("تمت إضافة المنتج إلى الحقيبة بنجاح!");
        toggleDrawer(true);
    };

    const handleQuantityIncrease = () => {
        if (quantityInputRef.current) {
            const quantity = Number(quantityInputRef.current.value);
            quantityInputRef.current.value = (quantity + 1).toString();
            setQuantity(Number(quantityInputRef.current.value));
        }
    };

    const handleQuantityDecrease = () => {
        if (quantityInputRef.current) {
            const quantity = Number(quantityInputRef.current.value);
            if (quantity > 1) {
                quantityInputRef.current.value = (quantity - 1).toString();
                setQuantity(Number(quantityInputRef.current.value));
            }
        }
    };

    const handleQuantityChange = () => {
        if (quantityInputRef.current) {
            const quantity = Number(quantityInputRef.current.value);
            setQuantity(quantity);
        }
    };

    const handleSelectChange = (value: string) => {
        if(value){
            setErrorMessage('')
        }
    }

    if (!product) {
        return <p className="text-red-500">المنتج غير موجود.</p>;
    }

    const handleActive = (index: number) => {
        setColors((prevItems) =>
            prevItems.map((item, i) => ({
                ...item,
                isActive: i === index,
            }))
        );
        const newImages = product.productsToColors.find(colorRelation => (
            colorRelation.color.name === colors[index].colorName
        ))?.images.map(img => ({
            url: img.url || '',
            isActive: img.isMain
        })) ?? []
        setImages(newImages);
    };


    return (
        <div className="flex flex-col gap-5 sm:py-1">

            <h1 className="text-3xl font-bold">{product.name}</h1>

            <div className="flex flex-row gap-3 flex-wrap">

                {product.productsToCategories.map((category,index) => (
                    <Link href={`/products?category=${encodeURI(category.category.name)}`} key={category.category.id+index}>
                        <p className="bg-gray-100 border border-gray-300 px-3 py-1 rounded-full text-xs hover:bg-gray-200 transition">
                            {category.category.name}
                        </p>
                    </Link>
                ))}

                <Link href={`/products?brand=${encodeURI(product.brand.name)}`}>
                    <p className="bg-gray-100 border border-gray-300 px-3 py-1 rounded-full text-xs hover:bg-gray-200 transition">
                        {product.brand.name}
                    </p>
                </Link>
                
            </div>

            <div className="flex flex-col gap-2">
                {totalDiscount > 0 ? (
                    <div className="flex gap-3 text-[var(--text)]/90">
                        <p className="text-[var(--annabi)] text-sm">
                            <del>{product.price}</del> د.ج
                        </p>
                        <p className="text-lg">{product.price - Math.round((product.price * totalDiscount) / 100)} د.ج</p>
                    </div>
                ) : (
                    <p className="text-lg text-[var(--text)]/90">{product.price} د.ج</p>
                )}
                <p className="text-[var(--text)]/70">{product.description}</p>
            </div>

            <div className="flex flex-col gap-4">
                
                <div className="flex flex-col gap-4">
                    <h2 className="font-semibold">الالوان</h2>
                    {colors.length > 0 && (
                        <div className="flex flex-row gap-5 py-5 px-2 overflow-x-scroll overflow-y-hidden">
                            {colors.map((color, index) => (
                                color.url ? (
                                    <div key={color.colorName+index} className="">
                                        <div className="w-10 h-20 ">
                                            <Image
                                                src={color.url}
                                                width={50}
                                                height={50}
                                                alt={`${color.colorName} option`}
                                                className={`aspect-2/3 w-10 h-20 cursor-pointer border object-cover ${
                                                    color.isActive ? 'border-[var(--text)] scale-110' : 'border-0 border-transparent'
                                                }`}
                                                onClick={() => handleActive(index)}
                                            />
                                        </div>
                                        <p className={`text-center text-xs ${
                                            color.isActive ? 'mt-3' : 'mt-1'
                                        }`}>{color.colorName}</p>
                                    </div>
                                ) : (
                                    <div key={color.colorName+index}>
                                        <div
                                            key={color.colorName+index}
                                            className={`
                                                cursor-pointer flex flex-col items-center justify-center w-10 h-20 border border-gray-300
                                                ${color.isActive ? 'border-[var(--text)] scale-110' : 'border-0 border-transparent'}
                                                
                                                `}
                                                onClick={() => handleActive(index)}
                                        >
                                            <p className="text-xs text-gray-400 text-center">لا توجد صورة لهذا اللون</p>
                                        </div>
                                        <p className={`text-center text-xs ${
                                            color.isActive ? 'mt-3' : 'mt-1'
                                        }`}>{color.colorName}</p>
                                    </div>
                                )
                            ))}
                        </div>
                    )}
                </div>

            </div>

            <OrderForm 
                product={product}
                colors={colors.map(color => color.colorName)}
                sizes={
                    product.productsToSizes.map(sizeRelation => sizeRelation.size.name)
                } 
            />

            <ToastContainer />
        </div>
    );
}
