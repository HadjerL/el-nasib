import { DeleteButton, UpdateButton } from "../common/buttons";
import { TUser, users } from "@/drizzle/schema/users/users";
import { revalidatePath } from "next/cache";
import { columns } from "./admins-table";
import { db } from "@/drizzle/db";
import { eq } from "drizzle-orm";

export async function deleteAdminWithId(id: string) {
    'use server';
    try {
        await db.delete(users)
            .where(eq(users.id, id))
            .returning();
        
        revalidatePath('/managingCenter/dashboard/admins');
        return { success: true };
    } catch (error) {
        console.error("Error deleting admin:", error);
        return { success: false, error: error instanceof Error ? error.message : 'Unknown error' };
    }
}

export default function AdminTableColumn(props:{
    admin: TUser
}){
    const { admin } = props; 
    return(
        <tr
            key={admin.id}
            className="border-b boder-l boder-r hover:bg-gray-100 transition"
        >
            {columns.map((column) => (
                <td
                    key={column.header}
                    className="py-2 px-4 text-gray-700"
                >
                    {admin[column.accessorKey]}
                </td>
            ))}
            <td className="text-center"><UpdateButton item='admins' id={admin.id}/></td>
            <td className="text-center"><DeleteButton deleteFunction={deleteAdminWithId} id={admin.id}/></td>
        </tr>
    )
}