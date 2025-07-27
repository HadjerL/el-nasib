import OrderGrid from "@/ui/dashboard/orders/order-grid";
import { Metadata } from "next";

export const revalidate = 60;
export const metadata: Metadata = {
    title: 'Gestion des commandes',
    description: 'Gérez les commandes dans votre tableau de bord.',
    openGraph: {
        title: 'Gestion des commandes | Annassib',
        description: 'Gérez les commandes dans votre tableau de bord.',
        url: 'https://annassib.com/admin/managingCenter/dashboard/orders/[id]',
        siteName: 'Annassib',
        locale: 'fr_FR',
    },
}

export default async function page({
    params
}: {
    params: Promise<{ id: string }>,
}){
    const { id } = await params;
    return(
        <div>
            <OrderGrid id={id}/>
        </div>
    )
}