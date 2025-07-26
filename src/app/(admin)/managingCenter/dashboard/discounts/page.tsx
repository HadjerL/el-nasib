import DiscountGrid from "@/ui/dashboard/discounts/dicount-grid";
import { CreateButton } from "@/ui/dashboard/common/buttons";
import Search from "@/ui/dashboard/common/search";
import { Suspense } from "react";

export default async function page(props: { 
    searchParams?: Promise<{
        query?: string,
    }> 
}){
    const searchParams = await props.searchParams;
    const query = searchParams?.query || '';

    return(
        <div className="w-full flex flex-col gap-8">
            <div>
                <h1 className="font-semibold text-2xl">Promotion</h1>
            </div>
            <div className="flex flex-col gap-4">
                <div className="flex gap-2">
                    <Suspense>
                        <Search placeholder="Rechercher des promotion..."/>
                    </Suspense>
                    <CreateButton placeholder="une promotion" item="discounts"/>
                </div>
                <div>
                    <DiscountGrid query={query}/>
                </div>
            </div>
        </div>
    )
}