'use client'

import { Button } from "@/components/ui/button"
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { TProductBrand } from "@/drizzle/schema/product/product-brand"
import { TProductCategory } from "@/drizzle/schema/product/product-categories"
import { TProductDiscount } from "@/drizzle/schema/product/product-discounts"
import { TProductSize } from "@/drizzle/schema/product/product-sizes"
import { TProductWithAll } from "@/lib/db/products"
import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import { toast, ToastContainer } from "react-toastify"
import { z } from "zod"
import { SelectionField } from "./selection-field"
import { SelectedItems } from "./selected-display"
import { useSelections } from "./selection-hook"
import { TProductColor } from "@/drizzle/schema/product/product-colors"
import Image from "next/image"
import { useCallback, useEffect, useState } from "react"
import { ColorImageUploads } from "./color-uploads"
import 'react-toastify/dist/ReactToastify.css';
import { useRouter } from "next/navigation"
import { TProductSizeGroup } from "@/drizzle/schema/product/product-size-groups"

const MAX_FILE_SIZE = 5 * 1024 * 1024; // 5MB
const ACCEPTED_IMAGE_TYPES = ['image/jpeg', 'image/png', 'image/webp'];

type ColorImageData = {
    mainImage?: File;
    additionalImages: File[];
    mainPreview?: string;
    additionalPreviews: {url: string, file?: File}[];
};

const productSchema = z.object({
    name: z.string().min(1, 'Le nom est requis.').max(255, 'Le nom ne peut pas dépasser 255 caractères.'),
    description: z.string().max(500, 'La description ne peut pas dépasser 500 caractères.').optional(),
    price: z.number().positive('Le prix doit être supérieur à 0.').min(0.01, 'Le prix minimum est 0.01.'),
    brandId: z.string().optional().nullable(),
    categoryIds: z.array(z.string().uuid()).optional(),
    sizeGroupId: z.string().optional().nullable(),
    sizeIds: z.array(z.string().uuid()).optional(),
    discountIds: z.array(z.string().uuid()).optional(), 
    principleColorId: z.string().optional(),
    principleColorImage: z.instanceof(File)
    .refine(file => file.size <= MAX_FILE_SIZE, "La taille maximale est de 5MB.")
    .refine(
        file => ACCEPTED_IMAGE_TYPES.includes(file.type),
        "Seuls les formats .jpg, .png et .webp sont acceptés."
    ).optional(),
    principleColorAdditionalImages: z
        .array(
            z.instanceof(File)
                .refine(file => file.size <= MAX_FILE_SIZE, "La taille maximale est de 5MB.")
                .refine(
                    file => ACCEPTED_IMAGE_TYPES.includes(file.type),
                    "Seuls les formats .jpg, .png et .webp sont acceptés."
                )
        ).optional(),
    otherColorsIds: z.array(z.string().uuid()).optional(), 
    colorImages: z.record(
        z.object({
            mainImage: z.instanceof(File)
                .refine(file => file.size <= MAX_FILE_SIZE, "La taille maximale est de 5MB.")
                .refine(file => ACCEPTED_IMAGE_TYPES.includes(file.type)),
            additionalImages: z.array(
                z.instanceof(File)
                    .refine(file => file.size <= MAX_FILE_SIZE, "La taille maximale est de 5MB.")
                    .refine(file => ACCEPTED_IMAGE_TYPES.includes(file.type))
                )
        }).partial()
    ).optional()
})

export default function CreateForm({
    product,
    brands,
    categories, 
    sizes,
    colors,
    discounts,
    sizeGroups,
}: {
    product?: TProductWithAll, 
    brands: TProductBrand[],
    categories: TProductCategory[],
    sizes: TProductSize[],
    colors: TProductColor[],
    discounts: TProductDiscount[],
    sizeGroups: TProductSizeGroup[]
}) {
    const initialProductCategories = product?.productsToCategories.map(categoryRelation => ({
        id: categoryRelation.category.id,
        name: categoryRelation.category.name
    })) ?? []
    
    const initialProductsizes = product?.productsToSizes.map(sizeRelation => ({
        id: sizeRelation.size.id,
        name: sizeRelation.size.name
    })) ?? []
    
    const initialProductDiscounts = product?.productsToDiscounts.map(discountRelation => ({
        id: discountRelation.discount.id,
        name: discountRelation.discount.discount.toString(),
    })) ?? []

    const initialProductColors = product?.productsToColors
        .filter(colorRelation => !colorRelation.isMain)
        .map(colorRelation => ({
            id: colorRelation.color.id,
            name: colorRelation.color.name
        })) ?? []

    const initialPrincipleColorId = product?.productsToColors
        .find(colorRelation => colorRelation.isMain)?.color.id || ''
    
    const initialPrincipleColorImage = product?.productsToColors
        .find(colorRelation => colorRelation.isMain)?.images
        .find(image => image.isMain)?.url || ''

    const initialAdditionalImages = product?.productsToColors
    .find(colorRelation => colorRelation.isMain)?.images
    .filter(image => !image.isMain) || []

    const initialAdditionalColorImages: Record<string, ColorImageData> = {};
    
    // Initialize with existing color images
    product?.productsToColors
        .filter(colorRelation => !colorRelation.isMain) // Only additional colors
        .forEach(colorRelation => {
            const colorId = colorRelation.color.id;
            const images = colorRelation.images;
            
            const mainImage = images.find(img => img.isMain);   
            const additionalImages = images.filter(img => !img.isMain)  ;
            
            initialAdditionalColorImages[colorId] = {
                mainPreview: mainImage?.url,
                additionalPreviews: additionalImages.map(img => ({ url: img.url })),
                mainImage: undefined,
                additionalImages: [] 
            };
    });

    const router = useRouter();
    const [previewImage, setPreviewImage] = useState<string | null>(initialPrincipleColorImage || null)
    const [additionalPreviews, setAdditionalPreviews] = useState<{
        url: string;
        file?: File; // Only for new uploads
        isExisting: boolean;
        }[]>(
        initialAdditionalImages.map(img => ({ 
            url: img.url,
            file: undefined,
            isExisting: true
        }))
    );
    const [removedAdditionalImages, setRemovedAdditionalImages] = useState<string[]>([]);
    const [colorImages, setColorImages] = useState<Record<string, ColorImageData>>(initialAdditionalColorImages);
    const [loading, setLoading] = useState(false);
    
    // const urlToFile = async (url: string): Promise<File> => {
    //     try {
    //         const response = await fetch(url);
    //         const blob = await response.blob();
            
    //         // Extract original filename from URL
    //         const urlParts = url.split('/');
    //         const originalFilename = urlParts[urlParts.length - 1];
            
    //         // Get content type from response headers or blob
    //         const contentType = response.headers.get('content-type') || blob.type;
            
    //         return new File([blob], originalFilename, { type: contentType });
    //     } catch (error) {
    //         console.error('Error converting URL to File:', error);
    //         throw error;
    //     }
    // };
    
    const handleImageChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0]
        if (!file) return

        // Create preview URL
        const previewUrl = URL.createObjectURL(file)
        setPreviewImage(previewUrl)

        // Clean up preview URL when component unmounts
        return () => URL.revokeObjectURL(previewUrl)
    }, [])
    
    const handleAdditionalImagesChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const files = Array.from(e.target.files || []);
        if (!files.length) return;

        const validFiles = files.filter(file => 
            file.size <= MAX_FILE_SIZE && 
            ACCEPTED_IMAGE_TYPES.includes(file.type)
        );

        const newPreviews = validFiles.map(file => ({
            url: URL.createObjectURL(file),
            file,
            isExisting: false
        }));

        setAdditionalPreviews(prev => [...prev, ...newPreviews]);

        // Update form value with only new files
        form.setValue('principleColorAdditionalImages', [
            ...(form.getValues('principleColorAdditionalImages') || []),
            ...validFiles
        ]);
    };

    const handleRemoveAdditionalImage = (index: number) => {
        setAdditionalPreviews(prev => {
            const newPreviews = [...prev];
            const removed = newPreviews[index];
            
            // Track removed existing images
            if (removed.isExisting) {
                setRemovedAdditionalImages(prev => [...prev, removed.url]);
            } else {
                // For new uploads, we need to remove from form state
                const currentAdditional = form.getValues('principleColorAdditionalImages') || [];
                const fileIndex = currentAdditional.findIndex(file => 
                    file.name === removed.file?.name && 
                    file.size === removed.file?.size
                );
                
                if (fileIndex !== -1) {
                    const newAdditional = [...currentAdditional];
                    newAdditional.splice(fileIndex, 1);
                    form.setValue('principleColorAdditionalImages', newAdditional);
                }
            }
            
            // Clean up the URL
            URL.revokeObjectURL(removed.url);
            
            // Remove from previews
            newPreviews.splice(index, 1);
            return newPreviews;
        });
    };

    const handleRemoveColor = (id: string) => {
        removeColor(id);
        // Clean up any image URLs
        const imageData = colorImages[id];
        if (imageData?.mainPreview) URL.revokeObjectURL(imageData.mainPreview);
        imageData?.additionalPreviews.forEach(p => URL.revokeObjectURL(p.url));
        // Remove from state
        setColorImages(prev => {
            const newState = {...prev};
            delete newState[id];
            return newState;
        });
    };

    useEffect(() => {
        return () => {
            if (previewImage) URL.revokeObjectURL(previewImage)
            additionalPreviews.forEach(preview => URL.revokeObjectURL(preview.url))
        }
    }, [previewImage, additionalPreviews])

    const {
        selections: selectedCategories,
        addSelection: addCategory,
        removeSelection: removeCategory
    } = useSelections(initialProductCategories)

    const {
        selections: selectedSizes,
        setSelections: setSelectedSizes,
        addSelection: addSize,
        removeSelection: removeSize
    } = useSelections(initialProductsizes)

    const {
        selections: selectedDiscounts,
        addSelection: addDiscount,
        removeSelection: removeDiscount
    } = useSelections(initialProductDiscounts)

    const [sizeOptions, setSizeOptions] = useState<TProductSize[]>(sizes)

    const form = useForm<z.infer<typeof productSchema>>({
        resolver: zodResolver(productSchema),
        defaultValues: {
            name: product?.name || "",
            description: product?.description || "",
            price: Number(product?.price) || 0,
            brandId: product?.brandId || "",
            categoryIds: initialProductCategories.map(productCategory => productCategory.id),
            sizeGroupId: product?.productsToSizes[0]?.size?.sizeGroupId || "",
            sizeIds: initialProductsizes.map(productSize => productSize.id),
            discountIds: initialProductDiscounts.map(productDiscount => productDiscount.id),
            principleColorId: initialPrincipleColorId,
            otherColorsIds: initialProductColors.map(productColor => productColor.id),
            principleColorImage: undefined as unknown as File,
        }
    })

    const principleColorId = form.watch('principleColorId')

    const {
        selections: selectedColors,
        addSelection: addColor,
        removeSelection: removeColor,
        getAvailableOptions: getAvailableOtherColors
    } = useSelections(initialProductColors, [principleColorId || ""])

    const availablePrincipleColors = colors.filter(
        color => !selectedColors.some(c => c.id === color.id)
    )

    const availableOtherColors = getAvailableOtherColors(colors)

    const handlePrincipleColorChange = (val: string) => {
        form.setValue('principleColorId', val)
        // If this color was in other colors, remove it
        if (selectedColors.some(c => c.id === val)) {
            removeColor(val)
        }
    }

    const handleAddOtherColor = (val: string) => {
        const color = colors.find(c => c.id === val)
        if (color) {
            addColor(color.id, color.name)
            // If this was the principle color, clear it
            if (form.getValues('principleColorId') === val) {
                form.setValue('principleColorId', '')
            }
            setColorImages(prev => ({
                ...prev,
                [color.id]: {
                    additionalImages: [],
                    additionalPreviews: []
                }
            }));
        }
    }

    const selectedPrincipleColor = colors.find(color => color.id === principleColorId)?.name || ''

    async function onSubmit(values: z.infer<typeof productSchema>) {
        setLoading(true);
        const formData = new FormData();
        
        // Basic product info
        formData.append('name', values.name);
        formData.append('description', values.description || '');
        formData.append('price', values.price.toString());
        formData.append('brandId', values.brandId || '');
        formData.append('sizeGroupId', values.sizeGroupId || '');
        
        // Arrays of IDs
        formData.append('categoryIds', JSON.stringify(selectedCategories.map(c => c.id)));
        formData.append('sizeIds', JSON.stringify(selectedSizes.map(s => s.id)));
        formData.append('discountIds', JSON.stringify(selectedDiscounts.map(d => d.id)));
        
        // Principle color and its images
        if (values.principleColorId) {
            formData.append('principleColorId', values.principleColorId);
            
            if (values.principleColorImage) {
                formData.append('principleColorImage', values.principleColorImage);
            }
            const validAdditionalPreviews = additionalPreviews.filter(
                preview => preview.url && (preview.isExisting || preview.file)
            );

            setAdditionalPreviews(validAdditionalPreviews);
            // Fix: Append additional images with the same field name
            if (values.principleColorAdditionalImages) {
                const validFiles = values.principleColorAdditionalImages.filter(
                    file => file && file.size > 0
                );
                validFiles.forEach(file => {
                    formData.append('principleColorAdditionalImages', file);
                });
            }

            removedAdditionalImages.forEach(url => {
                formData.append('removedAdditionalImageUrls', url);
            });
        }
        
        // Other colors and their images
        selectedColors.forEach((color, index) => {
            formData.append(`otherColors[${index}][colorId]`, color.id);
            
            const colorImageData = colorImages[color.id];
            if (colorImageData?.mainImage) {
                formData.append(`otherColors[${index}][mainImage]`, colorImageData.mainImage);
            }
            
            if (colorImageData?.additionalImages) {
                colorImageData.additionalImages.forEach((file) => {
                    formData.append(`otherColors[${index}][additionalImages]`, file);
                });
            }
        });
        console.log('Additional images to upload:', values.principleColorAdditionalImages);
        try {
            const url = product 
                ? `/api/products/${product.id}`
                : '/api/products';
            
            const method = product ? 'PUT' : 'POST';
            
            const response = await fetch(url, {
                method,
                body: formData,
            });

            if (response.ok) {
                const result = await response.json();
                console.log("🚀 ~ onSubmit ~ result:", result)
                toast.success(
                    product 
                        ? 'Le produit a été mis à jour avec succès'
                        : 'Le produit a été créé avec succès'
                );
                router.push('/managingCenter/dashboard/products');
                router.refresh();
            } else {
                const errorData = await response.json();
                toast.error(errorData.error || 'Une erreur est survenue');
            }
        } catch (error) {
            toast.error('Une erreur est survenue');
            console.error('Error submitting form:', error);
        } finally {
            setLoading(false)
        }
    }
    
    return (
        <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6 w-full">
                <FormField
                    control={form.control}
                    name="name"
                    render={({ field }) => (
                        <FormItem>
                            <FormLabel>Nom de produit</FormLabel>
                            <FormControl>
                                <Input placeholder="Nom de produit" {...field} />
                            </FormControl>
                            <FormMessage/>
                        </FormItem>
                    )}
                />
                
                <FormField
                    control={form.control}
                    name="description"
                    render={({ field }) => (
                        <FormItem>
                            <FormLabel>Déscription de produit</FormLabel>
                            <FormControl>
                                <Textarea placeholder="Déscription de produit" {...field} />
                            </FormControl>
                            <FormMessage/>
                        </FormItem>
                    )}
                />
                
                <FormField
                    control={form.control}
                    name="price"
                    render={({ field }) => (
                        <FormItem>
                            <FormLabel>Prix de produit(DZD)</FormLabel>
                            <FormControl>
                                <Input 
                                    type="number" 
                                    min={0} 
                                    placeholder="Prix de produit" 
                                    {...field} 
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
                <FormField
                    control={form.control}
                    name="brandId"
                    render={({field}) => (
                        <SelectionField
                            label="Marque"
                            placeholder="Séléctioner une marque"
                            value={field.value || ''}
                            onChange={field.onChange}
                            options={brands}
                            selectedOptions={[]}
                        />
                    )}
                />
                
                <SelectionField
                    label="Categories"
                    placeholder="Séléctioner une categorie à ajouter"
                    value=""
                    onChange={(val) => {
                        const category = categories.find(c => c.id === val)
                        if (category) addCategory(category.id, category.name)
                    }}
                    options={categories}
                    selectedOptions={selectedCategories}
                />
                <SelectedItems
                    label="Catégories sélétionées"
                    items={selectedCategories}
                    onRemove={removeCategory}
                />


                <h2 className="font-semibold mb-1">Tailles</h2> 
                <div className="space-y-6 border rounded-lg p-4">

                    <FormField
                        control={form.control}
                        name="sizeGroupId"
                        render={({field}) => (
                            <SelectionField
                                label="Groupe de tailles"
                                placeholder="Séléctioner un groupe de tailles"
                                value={field.value || ''}
                                onChange={(value) => {
                                    const groupSizes = sizes.filter(size => size.sizeGroupId === value);

                                    // Merge existing and new sizes without duplicates
                                    setSelectedSizes((prev) => {
                                        const newOnes = groupSizes.filter(
                                        size => !prev.some(sel => sel.id === size.id)
                                        );
                                        return [...newOnes];
                                    });

                                    field.onChange(value);
                                    setSizeOptions(groupSizes);
                                }}
                                options={sizeGroups}
                                selectedOptions={[]}
                            />
                        )}
                    />
                    <SelectionField
                        label="Tailles"
                        placeholder="Séléctioner une taille à ajouter"
                        value=""
                        onChange={(val) => {
                            const size = sizes.find(s => s.id === val)
                            if (size) addSize(size.id, size.name)
                        }}
                        options={sizeOptions}
                        selectedOptions={selectedSizes}
                    />
                    <SelectedItems
                        label="Tailles sélétionées"
                        items={selectedSizes}
                        onRemove={removeSize}
                    />
                </div>
                
                <SelectionField
                    label="Promotion"
                    placeholder="Séléctioner une promotion à ajouter"
                    value=""
                    onChange={(val) => {
                        const discount = discounts.find(d => d.id === val)
                        if (discount) addDiscount(discount.id, discount.discount.toString())
                    }}
                    options={discounts}
                    selectedOptions={selectedDiscounts}
                />
                <SelectedItems
                    label="Promotions sélétionées"
                    items={selectedDiscounts}
                    onRemove={removeDiscount}
                />
                <FormField
                    control={form.control}
                    name="principleColorId"
                    render={({field}) => (
                        <SelectionField
                            label="Couleur Principale"
                            placeholder="Séléctioner une couleur principale"
                            value={field.value || ''}
                            onChange={handlePrincipleColorChange}
                            options={availablePrincipleColors}
                            selectedOptions={[]}
                        />
                    )}
                />
                {principleColorId && (
                    <div className="space-y-6">
                        <h2 className="text-xl font-semibold">
                            Images pour la couleur: {selectedPrincipleColor}
                        </h2>

                        {/* Main Image Upload */}
                        <FormField
                            control={form.control}
                            name="principleColorImage"
                            render={({ field: { onChange } }) => (
                                <FormItem>
                                    <FormLabel>Image principale</FormLabel>
                                    <FormControl>
                                        <div className="flex flex-col gap-4">
                                            <Input 
                                                type="file" 
                                                accept="image/*"
                                                onChange={(e) => {
                                                    const file = e.target.files?.[0]
                                                    if (file) {
                                                        handleImageChange(e)
                                                        onChange(file)
                                                    } else {
                                                        onChange(null)
                                                    }
                                                }}
                                            />
                                            {(previewImage || initialPrincipleColorImage) && (
                                                <div className="relative group w-48 h-48">
                                                    <div className="relative w-full h-full">
                                                        <Image
                                                            src={previewImage || initialPrincipleColorImage}
                                                            alt="Preview"
                                                            fill
                                                            className="object-cover rounded-lg"
                                                        />
                                                    </div>
                                                    <Button
                                                        type="button"
                                                        variant="destructive"
                                                        size="sm"
                                                        className="absolute cursor-pointer -top-2 -right-2 opacity-0 group-hover:opacity-100 transition-opacity"
                                                        onClick={() => {
                                                            setPreviewImage(null)
                                                            onChange(null)
                                                            if (previewImage) {
                                                                URL.revokeObjectURL(previewImage)
                                                            }
                                                        }}
                                                    >
                                                        ×
                                                    </Button>
                                                </div>
                                            )}
                                        </div>
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />

                        {/* Additional Images Upload */}
                        <FormField
                            control={form.control}
                            name="principleColorAdditionalImages"
                            render={() => (
                                <FormItem>
                                    <FormLabel>Images supplémentaires</FormLabel>
                                    <FormControl>
                                        <div className="space-y-4">
                                            <Input 
                                                type="file" 
                                                accept="image/*"
                                                multiple
                                                onChange={handleAdditionalImagesChange}
                                            />
                                            
                                            <div className="flex flex-wrap gap-4">
                                                {additionalPreviews.map((preview, index) => (
                                                <div key={index} className="relative group">
                                                    <div className="relative w-32 h-32">
                                                    <Image
                                                        src={preview.url}
                                                        alt={`Additional image ${index}`}
                                                        fill
                                                        className="object-cover rounded-lg"
                                                    />
                                                    </div>
                                                    <Button
                                                    type="button"
                                                    variant="destructive"
                                                    size="sm"
                                                    className="cursor-pointer absolute -top-2 -right-2 sm:opacity-0 group-hover:opacity-100 transition-opacity "
                                                    onClick={() => handleRemoveAdditionalImage(index)}
                                                    >
                                                    ×
                                                    </Button>
                                                </div>
                                                ))}
                                            </div>
                                        </div>
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                    </div>
                )}
                <SelectionField
                    label="Autres couleurs"
                    placeholder="Séléctioner une couleur à ajouter"
                    value=""
                    onChange={handleAddOtherColor}
                    options={availableOtherColors}
                    selectedOptions={selectedColors}
                />
                <SelectedItems
                    label="Couler sélétionées"
                    items={selectedColors}
                    onRemove={removeColor}
                />
                {/* Display selected colors with their image uploads */}
                {selectedColors.map(color => {
                    const colorData = colorImages[color.id] || {
                        additionalImages: [],
                        additionalPreviews: []
                    };
                    
                    return (
                        <ColorImageUploads
                            key={color.id}
                            colorId={color.id}
                            colorName={color.name}
                            onMainImageChange={(file) => {
                                setColorImages(prev => ({
                                    ...prev,
                                    [color.id]: {
                                        ...prev[color.id],
                                        mainImage: file || undefined,
                                        mainPreview: file ? URL.createObjectURL(file) : undefined
                                    }
                                }));
                            }}
                            onAdditionalImagesChange={(files) => {
                                setColorImages(prev => ({
                                    ...prev,
                                    [color.id]: {
                                        ...prev[color.id],
                                        additionalImages: files,
                                        additionalPreviews: files.map(file => ({
                                            url: URL.createObjectURL(file),
                                            file
                                        }))
                                    }
                                }));
                            }}
                            onRemove={() => handleRemoveColor(color.id)}
                            mainPreview={colorData.mainPreview}
                            additionalPreviews={colorData.additionalPreviews}
                        />
                    );
                })}
                <Button className="cursor-pointer" type="submit" disabled={loading}>
                    {!product ?
                    loading ? "Création en cours..." : "Créer"
                    : loading? "Modéfication en cours...": "Modifier"}
                </Button>
                <ToastContainer/>
            </form>
        </Form>
    )
}
    
