import BrandGrid from "@/ui/dashboard/brands/brand-grid";
import { CreateButton } from "@/ui/dashboard/common/buttons";
import Search from "@/ui/dashboard/common/search";
import { Metadata } from "next";
import { Suspense } from "react";

export const revalidate = 60;
export const metadata: Metadata = {
    title: 'Gestion des marques',
    description: 'Gérez les marques disponibles pour les produits sur le site En Nasib.',
    openGraph: {
        title: 'Gestion des marques | Tableau de bord',
        description: 'Gérez les marques disponibles pour les produits sur le site En Nasib.',
        url: 'https://annassib.com/managingCenter/dashboard/brands',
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
        <div className="w-full flex flex-col gap-8">
            <div>
                <h1 className="font-semibold text-2xl">Marques</h1>
            </div>
            <div className="flex flex-col gap-4">
                <div className="flex gap-2">
                    <Suspense>
                        <Search placeholder="Rechercher des Marques..."/>
                    </Suspense>
                    <CreateButton placeholder="une marque" item="brands"/>
                </div>
                <div>
                    <BrandGrid query={query} currentPage={currentPage}/>
                </div>
            </div>
        </div>
    )
}