// import { CreateButton } from "@/ui/dashboard/common/buttons";
import Search from "@/ui/dashboard/common/search";
import TarifGrid from "@/ui/dashboard/tarifs/tarif.grid";
import { Metadata } from "next";
import { Suspense } from "react";

export const revalidate = 60;
export const metadata: Metadata = {
    title: 'Gestion des tarifs de livraison',
    description: 'Gérez les tarifs de livraison disponibles pour les produits sur le site En Nasib.',
    openGraph: {
        title: 'Gestion des tarifs de livraison | Tableau de bord',
        description: 'Gérez les tarifs de livraison disponibles pour les produits sur le site En Nasib.',
        url: 'https://annassib.com/managingCenter/dashboard/tarifs',
        siteName: 'النصيب',
        locale: 'fr_FR',
    },
}

export default async function page(props: { 
    searchParams?: Promise<{
        query?: string,
    }> 
}){
    const searchParams = await props.searchParams;
    const query = searchParams?.query || '';

    return(
        <div className="w-full flex flex-col gap-8">
            <div>
                <h1 className="font-semibold text-2xl">Tarifs de livraison</h1>
            </div>
            <div className="flex flex-col gap-4">
                <div className="flex gap-2">
                    <Suspense>
                        <Search placeholder="Rechercher des tarifs..."/>
                    </Suspense>
                    {/* <CreateButton placeholder="un tarif" item="tarifs"/> */}
                </div>
                <div>
                    <TarifGrid query={query}/>
                </div>
            </div>
        </div>
    )
}