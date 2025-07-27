import ColorGrid from "@/ui/dashboard/colors/color-grid";
import { CreateButton } from "@/ui/dashboard/common/buttons";
import Search from "@/ui/dashboard/common/search";
import { Metadata } from "next";
import { Suspense } from "react";

export const revalidate = 60;
export const metadata: Metadata = {
    title: 'Gestion des couleurs',
    description: 'Gérez les couleurs disponibles pour les produits sur le site En Nasib.',
    openGraph: {
        title: 'Gestion des couleurs | Tableau de bord',
        description: 'Gérez les couleurs disponibles pour les produits sur le site En Nasib.',
        url: 'https://annassib.com/managingCenter/dashboard/colors',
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
                <h1 className="font-semibold text-2xl">Coleurs</h1>
            </div>
            <div className="flex flex-col gap-4">
                <div className="flex gap-2">
                    <Suspense>
                        <Search placeholder="Rechercher des couleur..."/>
                    </Suspense>
                    <CreateButton placeholder="une couleur" item="colors"/>
                </div>
                <div>
                    <ColorGrid query={query}/>
                </div>
            </div>
        </div>
    )
}