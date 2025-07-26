import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { SelectionField } from "../products/selection-field";
import { productsSchema } from "./create-form";
import { TProductColor } from "@/drizzle/schema/product/product-colors";
import { TProductSize } from "@/drizzle/schema/product/product-sizes";
import { Button } from "@/components/ui/button";
import { ToastContainer } from "react-toastify";
import 'react-toastify/dist/ReactToastify.css';

import { Dispatch, SetStateAction, useState } from "react";
import DisplayProducts from "./display-products";
import { TProductWithImages } from "@/lib/db/products";

export interface productAttr{
    id: string,
    quantity: number,
    size: string,
    color: string,
    price: number,
    discountPercentage: number
}

export default function AddProductForm({
    colors,
    sizes,
    products,
    selectedProducts,
    setSelectedProducts,
}: {
    colors: TProductColor[],
    sizes: TProductSize[],
    products: TProductWithImages,
    initialSelectedProduct: productAttr[],
    selectedProducts: productAttr[],
    setSelectedProducts: Dispatch<SetStateAction<productAttr[]>>,
}){
    const [product, setProduct] =useState<productAttr>(
        {
            id: "",
            quantity: 0,
            size: "",
            color: "",
            price: 0,
            discountPercentage: 0,
        })

    const form = useForm<z.infer<typeof productsSchema>>({
            resolver: zodResolver(productsSchema),
            defaultValues: product,
        });
    
    async function onSubmit(values: z.infer<typeof productsSchema>) {
        const product = products?.find(product => product.id === values.id)
        const discounts = (product?.productsToDiscounts ?? [])
            .map((discount) => discount.discount)
            .filter((dis) => dis.isActivated);
    
        const totalDiscount = Math.max(...(discounts.map((d) => d.discount) || [0]), 0);

        const newProduct: productAttr = {
            id: values.id,
            quantity: values.quantity,
            size: values.size,
            color: values.color,
            price: (product?.price) ?? 0,
            discountPercentage: totalDiscount,
        }
        const existingProduct = selectedProducts.find(selectedProduct => (
            selectedProduct.id === newProduct.id
            && selectedProduct.color === newProduct.color
            && selectedProduct.size === newProduct.size
        ))
        if(existingProduct){
            const productExisting = products?.find(product => product.id === values.id)
            const discounts = (productExisting?.productsToDiscounts ?? [])
                .map((discount) => discount.discount)
                .filter((dis) => dis.isActivated);
            
            const totalDiscountExisting = Math.max(...(discounts.map((d) => d.discount) || [0]), 0);

            setSelectedProducts([
                ...selectedProducts.filter(selectedProduct => (
                    !(
                        selectedProduct.id === newProduct.id
                        && selectedProduct.color === newProduct.color
                        && selectedProduct.size === newProduct.size
                    )
                )),
                {
                    ...existingProduct,
                    quantity: existingProduct.quantity + newProduct.quantity,
                    price: existingProduct.price + newProduct.price,
                    discountPercentage: Math.max(totalDiscount, totalDiscountExisting),
                }
            ])
        } else {
            setSelectedProducts([
                ...selectedProducts,
                newProduct,
            ])
        }
        
    }

    return(
        <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6 w-full">
                <fieldset className="space-y-6">
                <legend className="text-lg font-semibold mb-2">Information de produits</legend>
                <FormField
                        control={form.control}
                        name="id"
                        render={({field}) => (
                            <SelectionField
                                label="Nom de produit"
                                placeholder="Séléctioner un produit"
                                value={field.value || ''}
                                onChange={field.onChange}
                                options={products?.map(product => ({
                                    id: product.id, 
                                    name: product.name
                                })) || []}
                                selectedOptions={[]}
                            />
                        )}
                    />
                    <FormField
                        control={form.control}
                        name="size"
                        render={({field}) => (
                            <SelectionField
                                label="Taille"
                                placeholder="Séléctioner une taille"
                                value={field.value || ''}
                                onChange={field.onChange}
                                options={sizes.map(size => ({
                                    id: size.name, 
                                    name: size.name
                                }))}
                                selectedOptions={[]}
                            />
                        )}
                    />
                    <FormField
                        control={form.control}
                        name="color"
                        render={({field}) => (
                            <SelectionField
                                label="Couleur"
                                placeholder="Séléctioner une couleur"
                                value={field.value || ''}
                                onChange={field.onChange}
                                options={colors.map(color => ({
                                    id: color.name,
                                    name: color.name,
                                }))}
                                selectedOptions={[]}
                            />
                        )}
                    />
                    <FormField
                        control={form.control}
                        name="quantity"
                        render={({ field }) => (
                            <FormItem>
                                <FormLabel>Quantité</FormLabel>
                                <FormControl>
                                    <Input 
                                        type="number" 
                                        min={0} 
                                        placeholder="Quantité" {...field} 
                                        onChange={(e) => {
                                            const value = parseFloat(e.target.value) || ''
                                            field.onChange(value)
                                        }}
                                    />
                                </FormControl>
                                <FormMessage/>
                            </FormItem>
                        )}
                    />
                </fieldset>
                <Button className="cursor-pointer" type="submit">Ajouter</Button>
                <DisplayProducts products={products} setSelectedProducts={setSelectedProducts} selectedProducts={selectedProducts} setProduct={setProduct}/>
                <ToastContainer/>
            </form>
        </Form>
    )
}