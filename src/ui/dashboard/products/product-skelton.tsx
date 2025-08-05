import { Card, CardContent } from "@/components/ui/card";

export default function ProductCardsSkeleton() {
    return (
        <div
            role="status"
            aria-label="Chargement des produits"
            className="grid grid-cols-1 xs:grid-cols-2 w-full lg:grid-cols-3 place-items-center gap-4"
        >
            {Array.from({ length: 6 }).map((_, index) => (
                <Card
                    key={index}
                    className="p-0 overflow-hidden h-full w-full min-h-[620px] animate-pulse"
                    aria-hidden="true"
                >
                    <CardContent className="p-0">
                        <div className="aspect-3/4 bg-gray-200 w-full" />
                        <div className="flex flex-col gap-3 p-4 items-center">
                            <div className="h-4 w-2/3 bg-gray-300 rounded" />
                            <div className="h-3 w-1/3 bg-gray-300 rounded" />
                            <div className="h-3 w-5/6 bg-gray-200 rounded" />
                            <div className="h-3 w-5/6 bg-gray-200 rounded" />
                            <div className="h-3 w-4/6 bg-gray-200 rounded" />
                            <div className="flex flex-row gap-2 justify-end items-end w-full mt-4">
                                <div className="h-8 w-8 bg-gray-300 rounded" />
                                <div className="h-8 w-8 bg-gray-300 rounded" />
                            </div>
                        </div>
                    </CardContent>
                </Card>
            ))}
        </div>
    );
}
