import { orders, TOrder } from "@/drizzle/schema/order/order";
import Search from "@/ui/dashboard/common/search";
import { desc } from "drizzle-orm";
import { db } from "@/drizzle/db";
import { UsersTable } from "@/ui/dashboard/users/users-table";
import { columns } from "@/ui/dashboard/users/user-columns";
import { TWilaya } from "@/drizzle/schema/order/wilaya";
import { TCity } from "@/drizzle/schema/order/city";
import { Suspense } from "react";
import { Metadata } from "next";
import UsersColumnsSkeleton from "@/ui/dashboard/users/user-skeleton";


export const revalidate = 60;

export const metadata : Metadata = {
    title: 'Utilisateurs',
    description: 'Gérez les utilisateurs de votre site depuis le panneau d\'administration.',
    openGraph: {
        title: 'Utilisateurs | Panneau d\'administration',
        description: 'Gérez les utilisateurs de votre site depuis le panneau d\'administration.',
        url: 'https://annassib.com/managingCenter/users',
        siteName: 'النصيب',
        locale: 'ar_DZ',
    },
}
export interface UniqueUser {
    id: string;
    firstName: string;
    lastName: string;
    phoneNumber: string;
    secondaryPhoneNumber?: string;
    address: string;
    wilaya: TWilaya;
    city: TCity;
    orderCount: number;
    lastOrderDate: string;
}
const columnNames = [
    'Prénom',
    'Nom',
    'N° de .tel',
    'N° de .tel secondaire',
    'Adresse',
    'Wilaya',
    'Commune',
]

export default async function page(
    props: { 
        searchParams?: Promise<{
            query?: string,
        }> 
    }
) {
    const searchParams = await props.searchParams;
    const query = searchParams?.query || '';
    
    let allOrders: TOrder[] = [];
    
    if (query) {
        allOrders = await db.query.orders.findMany({
            where: (order, {like, or}) => (
                or(
                    like(order.firtName, `%${query}%`),
                    like(order.lastName, `%${query}%`),
                    like(order.phoneNumber, `%${query}%`),
                    like(order.secondaryPhoneNumber, `%${query}%`),
                    like(order.address, `%${query}%`)
                )
            ),
            with: {
                wilaya: true,
                city: true,
                ordersToProducts: {
                    with: { 
                        product: {
                            with: {
                                brand: true,
                                productsToDiscounts: { with: { discount: true } },
                                productsToCategories: { with: { category: true } },
                                productsToColors: { with: { images: true, color: true } },
                                productsToSizes: { with: { size: true } },
                            }
                        }
                    },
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
                    with: { 
                        product: {
                            with: {
                                productsToDiscounts: { with: { discount: true } },
                                brand: true,
                                productsToCategories: { with: { category: true } },
                                productsToColors: { with: { images: true, color: true } },
                                productsToSizes: { with: { size: true } },
                            }
                        }
                    },
                },
            },
            orderBy: desc(orders.createdAt),
        });
    }

    // Process orders to get unique users
    const userMap = new Map<string, UniqueUser>();
    
    allOrders.forEach(order => {
        const userKey = `${order.firtName}-${order.lastName}-${order.phoneNumber}-${order.secondaryPhoneNumber}-${order.address}`;
        
        if (!userMap.has(userKey)) {
            userMap.set(userKey, {
                id: order.id, // Using the first order's ID as a placeholder
                firstName: order.firtName,
                lastName: order.lastName,
                phoneNumber: order.phoneNumber,
                secondaryPhoneNumber: order.secondaryPhoneNumber ?? undefined,
                address: order.address,
                wilaya: order.wilaya,
                city: order.city,
                orderCount: 1,
                lastOrderDate: order.createdAt
            });
        } else {
            const existingUser = userMap.get(userKey)!;
            existingUser.orderCount += 1;
            // Update last order date if this order is newer
            if (new Date(order.createdAt) > new Date(existingUser.lastOrderDate)) {
                existingUser.lastOrderDate = order.createdAt;
            }
        }
    });

    const uniqueUsers = Array.from(userMap.values());

    return (
        <div className="w-full flex flex-col gap-8">
            <div>
                <h1 className="font-semibold text-2xl">Utilisateurs</h1>
            </div>
            <div className="flex flex-col gap-4">
                <div className="flex gap-2">
                    <Suspense>
                        <Search placeholder="Rechercher des utilisateurs..."/>
                    </Suspense>
                </div>
                <div>
                    <Suspense fallback={<UsersColumnsSkeleton columns={columnNames}/>}>
                        <UsersTable columns={columns} data={uniqueUsers}/>
                    </Suspense>
                </div>
            </div>
        </div>
    )
}