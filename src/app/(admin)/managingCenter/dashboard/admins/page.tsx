import { CreateButton } from "@/ui/dashboard/common/buttons";
import AdminTable from "@/ui/dashboard/admins/admins-table";
import Search from "@/ui/dashboard/common/search";
import { Suspense } from "react";
import { Metadata } from "next";
import AdminTableSkeleton from "@/ui/dashboard/admins/admin-skeleton";

export const revalidate = 60;
export const metadata: Metadata = {
    title: 'Gestion des modérateurs',
    description: 'Gérez les modérateurs du site En Nasib.',
    openGraph: {
        title: 'Gestion des modérateurs | Tableau de bord',
        description: 'Gérez les modérateurs du site En Nasib.',
        url: 'https://annassib.com/managingCenter/dashboard/admins',
        siteName: 'النصيب',
        locale: 'fr_FR',
    },
}

export default async function page(
    props: { 
        searchParams?: Promise<{
            query?: string,
        }> 
    }
){
    const searchParams = await props.searchParams;
    const query = searchParams?.query || '';

    return(
        <div className="w-full flex flex-col gap-8">
            <div>
                <h1 className="font-semibold text-2xl">Moderateur</h1>
            </div>
            <div className="flex flex-col gap-4">
                <div className="flex gap-2">
                    <Suspense>
                        <Search placeholder="Rechercher des Moderateur..."/>
                    </Suspense>
                    <CreateButton placeholder="un moderateur" item="admins"/>
                </div>
                <div>
                    <Suspense fallback={<AdminTableSkeleton />}>
                        <AdminTable query={query}/>
                    </Suspense>
                </div>
            </div>
        </div>
    )
}