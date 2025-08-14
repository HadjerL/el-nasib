import { DeleteButton, UpdateButton } from "../common/buttons";
import { revalidatePath } from "next/cache";
import { db } from "@/drizzle/db";
import { eq } from "drizzle-orm";
import { productSizeGroups, TProductSizeGroup } from "@/drizzle/schema/product/product-size-groups";
import Link from "next/link";

export async function deleteColorWithId(id: string) {
    'use server';
    try {
        await db.delete(productSizeGroups)
            .where(eq(productSizeGroups.id, id))
            .returning();

        revalidatePath('/managingCenter/dashboard/size-groups');
        return { success: true };
    } catch (error) {
        console.error("Error deleting size group:", error);
        return { success: false, error: error instanceof Error ? error.message : 'Unknown error' };
    }
}

export default function SizeGroupCard({ sizeGroup }: { sizeGroup: TProductSizeGroup }) {
    return (
        <div className="relative w-full h-full min-h-[120px]">
            
                {/* Folder Container */}
                <div className="bg-gray-200 rounded-b-lg shadow-md relative">

                    <Link href={`/managingCenter/dashboard/size-groups/${sizeGroup.id}/sizes`}>
                        {/* Folder Tab */}
                        <div className="absolute -top-4 left-0 bg-gray-300 rounded-t-lg rounded-b-none px-4 py-1 shadow-sm">
                            <h3 className="text-sm font-semibold text-gray-800">{sizeGroup.name}</h3>
                        </div>
                        <div className="h-24 w-full"></div>
                    </Link>
                    {/* Folder Content */}
                </div>
                <div className="absolute bottom-4 right-0 pt-6 pb-4 px-3 flex flex-col gap-4 items-center">
                    <div className="flex flex-row gap-2 justify-end items-end w-full">
                        <UpdateButton item="size-groups" id={sizeGroup.id} />
                        <DeleteButton deleteFunction={deleteColorWithId} id={sizeGroup.id} />
                    </div>
                </div>
        </div>
    );
}
