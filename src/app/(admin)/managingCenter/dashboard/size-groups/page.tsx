import { CreateButton } from "@/ui/dashboard/common/buttons";
import Search from "@/ui/dashboard/common/search";
import { Suspense } from "react";
import { Metadata } from "next";
import SizeGroupGrid from "@/ui/dashboard/size-groups/size-group-grid";

export const revalidate = 60;

export const metadata : Metadata = {
    title: 'Gestion des groupes de tailles',
    description: 'Gérez les groupes de tailles de vêtements disponibles sur le site En Nasib.',
    openGraph: {
        title: 'Gestion des groupes de tailles | Tableau de bord',
        description: 'Gérez les groupes de tailles de vêtements disponibles sur le site En Nasib.',
        url: 'https://annassib.com/managingCenter/dashboard/size-groups',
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
                <h1 className="font-semibold text-2xl">Groupe de tailles</h1>
            </div>
            <div className="flex flex-col gap-4">
                <div className="flex gap-2">
                    <Suspense>
                        <Search placeholder="Rechercher des groupes de taille..."/>
                    </Suspense>
                    <CreateButton placeholder="un groupe de taille" item="size-groups"/>
                </div>
                <div>
                    <SizeGroupGrid query={query}/>
                </div>
            </div>
        </div>
    )
}