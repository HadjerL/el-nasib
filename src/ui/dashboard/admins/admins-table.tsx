import AdminTableColumn from "@/ui/dashboard/admins/admin-columns";
import { TUser } from "@/drizzle/schema/users/users";
import { db } from "@/drizzle/db";
import { or } from "drizzle-orm";

export const columns: { accessorKey: keyof TUser; header: string }[] = [
    {
        accessorKey: "lastName",
        header: "Nom",
    },
    {
        accessorKey: "firstName",
        header: "Prénom",
    },
    {
        accessorKey: "phoneNumber",
        header: "Numéro de téléphone",
    },
    {
        accessorKey: "role",
        header: "Rôle",
    },
];


export default async function AdminTable(props: { query: string }) {
    const { query } = props;
    let admins: TUser[] | [] = [];
    if (query) {
        admins = await db.query.users.findMany({
            where: (user, { like }) =>
                or(
                    like(user.firstName, `%${query}%`),
                    like(user.lastName, `%${query}%`),
                    like(user.phoneNumber, `%${query}%`),
                    like(user.role, `%${query}%`)
                ),
        });
    } else {
        admins = await db.query.users.findMany({});
    }

    return (
        <div className="overflow-x-auto w-full">
            <table className="w-full border-collapse rounded-t-lg overflow-hidden">
                <thead>
                    <tr className="bg-primary rounde text-white">
                        {columns.map((column) => (
                            <th
                                key={column.header}
                                className="py-3 px-4 text-left text-sm font-medium"
                            >
                                {column.header}
                            </th>
                        ))}
                        <th className="font-medium text-sm">Modifier</th>
                        <th className="font-medium text-sm">Suprimer</th>
                    </tr>
                </thead>
                <tbody>
                    {admins.map((admin) => (
                        <AdminTableColumn key={admin.id} admin={admin}/>
                    ))}
                </tbody>
            </table>
            {admins.length === 0 && (
                <p className="text-center text-gray-500 mt-4">
                    Aucun administrateur trouvé.
                </p>
            )}
        </div>
    );
}
