import { Product } from "@/lib/type";
import Image from "next/image";

export default function OrderProducts(props: {
    cart: Product[],
    tarif?: number,
}){
    const {cart, tarif} =props
    return(
        <div className="w-full grid gap-2 space-y-6 rounded-lg">
            {
                cart.length > 0 ? (
                    cart.map(selectedProduct => (
                        <div 
                            key={`${selectedProduct.id}${selectedProduct.color}${selectedProduct.size}`}
                            className="relative group rounded-lg p-4 border flex flex-row gap-4"
                        >
                            {
                                selectedProduct.thumbnail ? (
                                    <Image
                                        src={selectedProduct.thumbnail}
                                        width={110}
                                        height={180}
                                        alt={`${selectedProduct.name}`}
                                        className="aspect-110/180 w-[110px] h-[180px] object-cover rounded-lg"
                                    />
                                ): (
                                    <p className="aspect-110/180 w-[110px] h-[180px] flex items-center p-4 border rounded-lg text-center">Image non-insérée</p>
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
                                        {/* <p><span className="text-gray-600">Prix de livraison: </span>{selectedProduct.price - (selectedProduct.price * selectedProduct.discountPercentage) / 100} DZD</p> */}
                                        <p><span className="text-gray-600">Prix: </span>{selectedProduct.price - (selectedProduct.price * selectedProduct.discountPercentage) / 100} DZD &times; {selectedProduct.quantity} = {(selectedProduct.price - (selectedProduct.price * selectedProduct.discountPercentage) / 100) * (selectedProduct?.quantity || 0)} DZD</p>
                                    </div>
                                ): (
                                    <div>
                                        <p><span className="text-gray-600">Prix unité: </span>{selectedProduct.price} DZD</p>
                                        {tarif != null && (<p><span className="text-gray-600">Prix livraison: </span>{tarif} DZD</p>)}
                                        <p><span className="text-gray-600">Prix: </span>{selectedProduct.price} DZD &times; {selectedProduct.quantity} + {(tarif ?? 0)} DZD = {selectedProduct.price * (selectedProduct?.quantity || 0) + (tarif ?? 0)} DZD</p>
                                    </div>
                                )}
                            </div>
                        </div>
                    ))
                ) : (
                    <p className="text-center text-gray-500">Ajouter des Produit les voir ici</p>
                )
            }
        </div>
    )
}