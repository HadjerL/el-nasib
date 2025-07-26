import { CreateButton } from "@/ui/dashboard/common/buttons";
import AdminTable from "@/ui/dashboard/admins/admins-table";
import Search from "@/ui/dashboard/common/search";
import { Suspense } from "react";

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
                    <AdminTable query={query}/>
                </div>
            </div>
        </div>
    )
}