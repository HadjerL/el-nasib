import { CreateButton } from "@/ui/dashboard/common/buttons";
import SizeGrid from "@/ui/dashboard/sizes/size-grid";
import Search from "@/ui/dashboard/common/search";
import { Suspense } from "react";
import { Metadata } from "next";
import Link from "next/link";
import { FaPlus } from "react-icons/fa";
import Breadcrumbs from "@/ui/dashboard/common/bread-curmbs";
import { db } from "@/drizzle/db";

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
    }>,
    params: Promise<{ group: string }>,
}){
    const searchParams = await props.searchParams;
    const query = searchParams?.query || '';
    const { group } = await props.params;

    const sizeGroup = await db.query.productSizeGroups.findFirst({
        where: (sizeGroups,{eq}) => eq(sizeGroups.id, group),
    });

    return(
        <div className="w-full flex flex-col gap-8">
            <div>
                <Breadcrumbs breadcrumbs={[
                    {
                        label: 'Groupe de tailles',
                        href: '/managingCenter/dashboard/size-groups'
                    },
                    {
                        label: `Tailles ${sizeGroup?.name ? sizeGroup.name.trim().charAt(0).toUpperCase() + sizeGroup.name.slice(1) : ''}`,
                        href: `/managingCenter/dashboard/size-groups/${group}/sizes`,
                        active: true,
                    },
                ]}/>
            </div>
            <div className="flex flex-col gap-4">
                <div className="flex gap-2">
                    <Suspense>
                        <Search placeholder="Rechercher des taille..."/>
                    </Suspense>
                    <Link
                        href={`/managingCenter/dashboard/size-groups/${group}/sizes/create`}
                        className="flex items-center rounded-lg bg-primary px-4 text-sm font-medium text-white transition-colors hover:bg-primary/95 focus-visible:outline focus-visible:outline-offset-2 focus-visible:outline-blue-600 shrink-0"
                    >
                        <span className="hidden md:block">Créer une taille</span>{' '}
                        <FaPlus className="h-5 md:ml-4" />
                    </Link>
                </div>
                <div>
                    <SizeGrid query={query} group={group} />
                </div>
            </div>
        </div>
    )
}