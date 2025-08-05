import { OrderTable } from "@/ui/dashboard/orders/order-table";
import { columns } from "@/ui/dashboard/orders/order-columns";
import { orders, TOrder } from "@/drizzle/schema/order/order";
import { CreateButton } from "@/ui/dashboard/common/buttons";
import Search from "@/ui/dashboard/common/search";
import { desc } from "drizzle-orm";
import { db } from "@/drizzle/db";
import StatusFilter from "@/ui/dashboard/orders/status-filter";
import { Suspense } from "react";
import { Metadata } from "next";
import UsersColumnsSkeleton from "@/ui/dashboard/users/user-skeleton";

export const revalidate = 60;
export const metadata: Metadata = {
    title: 'Gestion des commandes',
    description: 'Gérez les commandes des clients sur le site En Nasib.',
    openGraph: {
        title: 'Gestion des commandes | Tableau de bord',
        description: 'Gérez les commandes des clients sur le site En Nasib.',
        url: 'https://annassib.com/managingCenter/dashboard/orders',
        siteName: 'النصيب',
        locale: 'fr_FR',
    },
}

const columnNames = [
    'Date',
    'Prénom',
    'Nom',
    'N° de .tel',
    'N° de .tel secondaire',
    'Adresse',
    'Etat',
    'Wilaya',
    'Commune',
    'Prix(DZD)',
]

export default async function page(
    props: { 
        searchParams?: Promise<{
            query?: string,
            status?: string,
        }> 
    }
){
    const searchParams = await props.searchParams;
    const query = searchParams?.query || '';
    const status = (searchParams?.status as "EN_ATTENTE" | "CONFIRMÉ" | "EXPÉDIÉ" | "RETOURNÉ" | "ARCHIVÉ" | "ANNULÉ" | "all") || "all";
    let allOrders: TOrder[] | [] =[];
    if (query){
        if(status !== 'all'){
            allOrders = await db.query.orders.findMany({
                where: (order, {like, or, and, eq})=>(
                    and(
                        or(
                            like(order.firtName, `%${query}%`),
                            like(order.lastName, `%${query}%`),
                            like(order.phoneNumber, `%${query}%`),
                            like(order.secondaryPhoneNumber, `%${query}%`),
                            like(order.phoneNumber, `%${query}%`),
                            like(order.status, `%${query}%`),
                            like(order.address, `%${query}%`)
                        ),
                        eq(order.status, status)
                    )
                ),
                with: {
                    wilaya: true,
                    city: true,
                    ordersToProducts: {
                        with: { product: {
                            with: {
                                        brand: true,
                                        productsToDiscounts: { with: { discount: true } },
                                        productsToCategories: { with: { category: true } },
                                        productsToColors: { with: { images: true, color: true } },
                                        productsToSizes: { with: { size: true } },
                                    }
                        }},
                    },
                },
                orderBy: desc(orders.createdAt),
            })
        } else {
            allOrders = await db.query.orders.findMany({
                where: (order, {like, or,})=>(
                    or(
                        like(order.firtName, `%${query}%`),
                        like(order.lastName, `%${query}%`),
                        like(order.phoneNumber, `%${query}%`),
                        like(order.secondaryPhoneNumber, `%${query}%`),
                        like(order.phoneNumber, `%${query}%`),
                        like(order.status, `%${query}%`),
                        like(order.address, `%${query}%`)
                    )
                ),
                with: {
                    wilaya: true,
                    city: true,
                    ordersToProducts: {
                        with: { product: {
                            with: {
                                        brand: true,
                                        productsToDiscounts: { with: { discount: true } },
                                        productsToCategories: { with: { category: true } },
                                        productsToColors: { with: { images: true, color: true } },
                                        productsToSizes: { with: { size: true } },
                                    }
                        }},
                    },
                },
                orderBy: desc(orders.createdAt),
            })
        }
    } else {
        if(status !== 'all'){
            allOrders = await db.query.orders.findMany({
                where:(order, {eq})=>(
                    eq(order.status, status)
                ),
                with: {
                    wilaya: true,
                    city: true,
                    ordersToProducts: {
                        with: { product: {
                            with: {
                                productsToDiscounts: { with: { discount: true } },
                                brand: true,
                                productsToCategories: { with: { category: true } },
                                productsToColors: { with: { images: true, color: true } },
                                productsToSizes: { with: { size: true } },
                            }
                        }},
                    },
                },
                orderBy: desc(orders.createdAt),
            });
        } else {
            allOrders = await db.query.orders.findMany({
                with: {
                    wilaya: true,
                    city: true,
                    ordersToProducts: {
                        with: { product: {
                            with: {
                                productsToDiscounts: { with: { discount: true } },
                                brand: true,
                                productsToCategories: { with: { category: true } },
                                productsToColors: { with: { images: true, color: true } },
                                productsToSizes: { with: { size: true } },
                            }
                        }},
                    },
                },
                orderBy: desc(orders.createdAt),
            });
        }
    }
    return(
        <div className="w-full flex flex-col gap-8">
            <div>
                <h1 className="font-semibold text-2xl">Commandes</h1>
            </div>
            <div className="flex flex-col gap-4">
                <div className="flex gap-2">
                    <CreateButton placeholder="une commande" item="orders"/>
                    <Suspense>
                        <StatusFilter defaultValue={status}/>
                    </Suspense>
                    <Suspense>
                        <Search placeholder="Rechercher des Commandes..."/>
                    </Suspense>
                </div>
                <div>
                    <Suspense fallback={<UsersColumnsSkeleton columns={columnNames}/>}>
                        <OrderTable columns={columns} data={allOrders}/>
                    </Suspense>
                </div>
            </div>
        </div>
    )
}