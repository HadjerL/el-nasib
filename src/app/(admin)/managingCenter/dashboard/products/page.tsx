import { CreateButton } from "@/ui/dashboard/common/buttons";
import Search from "@/ui/dashboard/common/search";
import ProductGrid from "@/ui/dashboard/products/products-grid";
import { Metadata } from "next";
import { Suspense } from "react";

export const revalidate = 60;
export const metadata: Metadata ={
    title: 'Gestion des produits',
    description: 'Gérez les produits disponibles sur le site En Nasib.',
    openGraph: {
        title: 'Gestion des produits | Tableau de bord',
        description: 'Gérez les produits disponibles sur le site En Nasib.',
        url: 'https://annassib.com/managingCenter/products',
        siteName: 'النصيب',
        locale: 'fr_FR',
    },
}

export default async function page(props: { 
    searchParams?: Promise<{
        query?: string,
        page?: string,
    }> 
}){
    const searchParams = await props.searchParams;
    const query = searchParams?.query || '';
    const currentPage = Number(searchParams?.page) || 1;

    return(
        <div className="w-full flex flex-col gap-8 ">
            <div>
                <h1 className="font-semibold text-2xl">Produit</h1>
            </div>
            <div className="flex flex-col gap-4">
                <div className="flex gap-2">
                    <Suspense>
                        <Search placeholder="Rechercher des produit..."/>
                    </Suspense>
                    <CreateButton placeholder="un produit" item="products"/>
                </div>
                <div>
                    <ProductGrid query={query} currentPage={currentPage}/>
                </div>
            </div>
        </div>
    )
}