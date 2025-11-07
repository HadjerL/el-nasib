import { db } from "@/drizzle/db";
import GeneralStatCard from "./stat-card";
import { orders, ordersToProducts, products } from "@/drizzle/schema";
import { eq, sql } from "drizzle-orm";
import { formatCurrency } from "@/lib/utils";
import { FaRegUser } from "react-icons/fa";
import { MdAttachMoney } from "react-icons/md";
import { MdOutlineNearbyOff } from "react-icons/md";
import { TbInvoice } from "react-icons/tb";
import OrderStateRadarChart from "./radar-chart";
import { OrderTimeBarChart } from "./order-bar-chart";

async function getArchivedOrdersRevenue() {
    const result = await db
        .select({
            totalRevenue: sql<number>`sum(${ordersToProducts.quantity} * ${products.price})`,
        })
        .from(orders)
        .innerJoin(ordersToProducts, eq(orders.id, ordersToProducts.orderId))
        .innerJoin(products, eq(ordersToProducts.productId, products.id))
        .where(eq(orders.status, "ARCHIVÉ"))
        .execute();

    return result[0]?.totalRevenue || 0;
}

export default async function StatCardsGrid(){
    const totalOrders = await db.$count(orders, eq(orders.status, "ARCHIVÉ"));
    const totalRevenue = await getArchivedOrdersRevenue();
    const formattedRevenue = formatCurrency(totalRevenue);
    const aov = Math.floor(totalRevenue/totalOrders) || 0;
    const formattedAov = formatCurrency(aov)
    const allOrders = await db.query.orders.findMany();

    const uniqueUsersSet = new Set<string>();

    allOrders.forEach(order => {
        const userKey = `${order.firtName}-${order.lastName}-${order.phoneNumber}-${order.secondaryPhoneNumber}-${order.address}`;
        uniqueUsersSet.add(userKey);
    });

    const uniqueUsersCount = uniqueUsersSet.size;


    return(
        <section className="space-y-6">
            <div>
                <h1 className="font-semibold text-2xl">Aperçu général</h1>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <div title={`Total commandes: ${totalOrders} — Nombre total de commandes archivées`}>
                    <GeneralStatCard title="Commandes Totales" Icon={TbInvoice} stat={totalOrders.toString()}/>
                </div>
                <div title={`Total revenu: ${totalRevenue} — Revenu total brut`}>
                    <GeneralStatCard title="Revenu Total" Icon={MdAttachMoney} stat={formattedRevenue}/>
                </div>
                <div title={`Panier moyen (AOV): ${formattedAov} — Valeur moyenne par commande (calculé en divisant le revenu total par le nombre total de commandes)`}>
                    <GeneralStatCard title="Panier Moyen (AOV)" Icon={MdOutlineNearbyOff} stat={formattedAov.toString()}/>
                </div>
                <div title={`Clients: ${uniqueUsersCount} — Nombre total de clients uniques`}>
                    <GeneralStatCard title="Clients" Icon={FaRegUser} stat={uniqueUsersCount.toString()}/>
                </div>
            </div>
            <div>
                <h2>Commandes</h2>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                    <OrderStateRadarChart />
                    <OrderTimeBarChart />
                </div>
            </div>
        </section>
    )
}