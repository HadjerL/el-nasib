import CategoryGrid from "@/ui/dashboard/categories/category-grid";
import { CreateButton } from "@/ui/dashboard/common/buttons";
import Search from "@/ui/dashboard/common/search";
import { Suspense } from "react";

export default async function page(props: { 
    searchParams?: Promise<{
        query?: string,
        page?: string,
    }> 
}){
    const searchParams = await props.searchParams;
    const query = searchParams?.query || '';
    const currentPage = Number(searchParams?.page) || 1;

    return(
        <div className="w-full flex flex-col gap-8">
            <div>
                <h1 className="font-semibold text-2xl">Catégories</h1>
            </div>
            <div className="flex flex-col gap-4">
                <div className="flex gap-2">
                    <Suspense>
                        <Search placeholder="Rechercher des catégories..."/>
                    </Suspense>
                    <CreateButton placeholder="une catérie" item="categories"/>
                </div>
                <div>
                    <CategoryGrid query={query} currentPage={currentPage}/>
                </div>
            </div>
        </div>
    )
}