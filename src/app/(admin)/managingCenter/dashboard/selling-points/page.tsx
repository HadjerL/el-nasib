import SellingPointsGrid from "@/ui/dashboard/selling-points/selling-points-grid";
import { CreateButton } from "@/ui/dashboard/common/buttons";
import Search from "@/ui/dashboard/common/search";
import { Suspense } from "react";
import { Metadata } from "next";

export const revalidate = 60;
export const metadata: Metadata ={
    title: 'Gestion des points de vente',
    description: 'Gérez les points de vente disponibles sur le site En Nasib.',
    openGraph: {
        title: 'Gestion des points de vente | Tableau de bord',
        description: 'Gérez les points de vente disponibles sur le site En Nasib.',
        url: 'https://annassib.com/managingCenter/selling-points',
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
                <h1 className="font-semibold text-2xl">Points de vente</h1>
            </div>
            <div className="flex flex-col gap-4">
                <div className="flex gap-2">
                    <Suspense>
                        <Search placeholder="Rechercher des points de vente..."/>
                    </Suspense>
                    <CreateButton placeholder="un point de vente" item="selling-points"/>
                </div>
                <div>
                    <SellingPointsGrid query={query} currentPage={currentPage}/>
                </div>
            </div>
        </div>
    )
}