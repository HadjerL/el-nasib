import { CreateButton } from "@/ui/dashboard/common/buttons";
import SizeGrid from "@/ui/dashboard/sizes/size-grid";
import Search from "@/ui/dashboard/common/search";
import { Suspense } from "react";
import { Metadata } from "next";

export const revalidate = 60;

export const metadata : Metadata = {
    title: 'Gestion des tailles',
    description: 'Gérez les tailles de vêtements disponibles sur le site En Nasib.',
    openGraph: {
        title: 'Gestion des tailles | Tableau de bord',
        description: 'Gérez les tailles de vêtements disponibles sur le site En Nasib.',
        url: 'https://annassib.com/managingCenter/sizes',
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
                <h1 className="font-semibold text-2xl">Taille</h1>
            </div>
            <div className="flex flex-col gap-4">
                <div className="flex gap-2">
                    <Suspense>
                        <Search placeholder="Rechercher des taille..."/>
                    </Suspense>
                    <CreateButton placeholder="une taille" item="sizes"/>
                </div>
                <div>
                    <SizeGrid query={query}/>
                </div>
            </div>
        </div>
    )
}