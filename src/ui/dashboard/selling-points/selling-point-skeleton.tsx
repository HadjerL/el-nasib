import { Card, CardContent } from "@/components/ui/card";

export default function SellingPointSkeleton() {
    return (
        <div
            role="status"
            aria-label="Chargement des categories"
            className="grid grid-cols-1 xs:grid-cols-2 lg:grid-cols-4 place-items-center gap-4 w-full"
        >
            {Array.from({ length: 4 }).map((_, index) => (
                <Card
                    key={index}
                    className="p-0 overflow-hidden h-full w-full min-h-[330px] animate-pulse"
                    aria-hidden="true"
                >
                    <CardContent className="p-0">
                        <div className="aspect-4/3 bg-gray-200 w-full" />
                        <div className="flex flex-col gap-3 p-4 items-center">
                            <div className="h-4 w-2/3 bg-gray-300 rounded" />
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
