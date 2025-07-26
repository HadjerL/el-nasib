import { Dispatch, SetStateAction } from "react";
import { productAttr } from "./add-product-form";
import { TProductWithImages } from "@/lib/db/products";
import Image from "next/image";
import { Button } from "@/components/ui/button";

export default function DisplayProducts({
    // setProduct,
    selectedProducts,
    products,
    setSelectedProducts
}: {
    setProduct:  Dispatch<SetStateAction<productAttr>>
    products: TProductWithImages,
    selectedProducts: productAttr[],
    setSelectedProducts: Dispatch<SetStateAction<productAttr[]>>
}){
    const pros = selectedProducts.map(pro => (
        {
            id: pro.id ?? '',
            name: products?.find(product => product.id === pro.id)?.name ?? '',
            color: pro.color ?? '',
            size: pro.size ?? '',
            quantity: pro.quantity ?? '',
            url: products?.find(product => (
                product.id === pro.id
            ))?.productsToColors.find(colorRelation => (
                colorRelation.isMain
            ))?.images.find(image => (
                image.isMain
            ))?.url ?? '',
            price: pro.price,
            discountPercentage: pro.discountPercentage,
        }
    ))
    const handleRemove = (prod:{
        id: string,
        name: string,
        size: string,
        url: string,
        color: string,
        quantity: number,
        price: number,
        discountPercentage: number,
    })=>{
        setSelectedProducts([
            ...selectedProducts.filter(selectedProduct=>(
                !(selectedProduct.id === prod.id
                && selectedProduct.size === prod.size
                && selectedProduct.color === prod.color)
            ))
        ])
    }
    return(
        <div className="border grid gap-2 space-y-6 rounded-lg p-4">
            {
                selectedProducts.length > 0 ? (
                    pros.map(selectedProduct => (
                        <div 
                            key={`${selectedProduct.id}${selectedProduct.color}${selectedProduct.size}`}
                            className="relative group rounded-lg p-4 border flex flex-row gap-4"
                        >
                            {
                                selectedProduct.url ? (
                                    <Image
                                        src={selectedProduct.url}
                                        width={75}
                                        height={120}
                                        alt={`${selectedProduct.name}`}
                                        className="aspect-75/120 object-cover rounded-lg"
                                    />
                                ): (
                                    <p className="aspect-75/120 w-[75px] h-[120px] flex items-center p-4 border rounded-lg text-center">Image non-insérée</p>
                                )
                            }
                            {selectedProduct.discountPercentage > 0 && (
                                <div className="absolute top-2 py-1 px-6 rounded-lg right-2 bg-[var(--annabi)] text-sm text-[var(--light)]">
                                    <p>- {selectedProduct.discountPercentage} %</p>
                                </div>
                            )}
                            <div>
                                <p><span className="text-gray-600">Nom: </span>{selectedProduct.name}</p>
                                <div className="flex flex-row gap-2">
                                    <p><span className="text-gray-600">Taille: </span>{selectedProduct.size}</p>
                                    <p><span className="text-gray-600">Couleur: </span>{selectedProduct.color}</p>
                                </div>
                                <p><span className="text-gray-600">Quantité: </span>{selectedProduct.quantity}</p>
                                { selectedProduct.discountPercentage > 0 ? (
                                    <div>
                                        <p><span className="text-gray-600">Prix unité: </span><span className="text-[var(--dark-red)]"><del>{selectedProduct.price} DZD</del></span></p>
                                        <p><span className="text-gray-600">Prix unité(avec remise): </span>{selectedProduct.price - (selectedProduct.price * selectedProduct.discountPercentage) / 100} DZD</p>
                                        <p><span className="text-gray-600">Prix: </span>{selectedProduct.price - (selectedProduct.price * selectedProduct.discountPercentage) / 100} DZD &times; {selectedProduct.quantity} = {(selectedProduct.price - (selectedProduct.price * selectedProduct.discountPercentage) / 100) * (selectedProduct?.quantity || 0)} DZD</p>
                                    </div>
                                ): (
                                    <div>
                                        <p><span className="text-gray-600">Prix unité: </span>{selectedProduct.price} DZD</p>
                                        <p><span className="text-gray-600">Prix: </span>{selectedProduct.price} DZD &times; {selectedProduct.quantity} = {selectedProduct.price * (selectedProduct?.quantity || 0)} DZD</p>
                                    </div>
                                ) }
                            </div>
                            <Button
                                type="button"
                                variant="destructive"
                                size="sm"
                                className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity"
                                onClick={() => handleRemove(selectedProduct)}
                            >
                                ×
                            </Button>
                        </div>
                    ))
                ) : (
                    <p className="text-center text-gray-500">Ajouter des Produit les voir ici</p>
                )
            }
        </div>
    )
}