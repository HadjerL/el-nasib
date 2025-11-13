import { TWilayaTarif } from "@/drizzle/schema/order/tarifs";
import TarifCard from "@/ui/dashboard/tarifs/tarif-card";

export default function tarifCards({
    tarifs,
} : {
    tarifs: TWilayaTarif[];
}) {
    return (
        <div className="grid w-full grid-cols-1 xs:grid-cols-2 lg:grid-cols-4 place-items-center gap-4">
            {
                tarifs.map(tarif => (
                    <TarifCard key={tarif.id} tarif={tarif}/>
                ))
            }
        </div>
    )
}