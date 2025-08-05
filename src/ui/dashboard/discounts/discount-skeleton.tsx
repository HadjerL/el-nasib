import { Card, CardContent } from "@/components/ui/card";

export default function DiscountSkeleton() {
    return (
        <div
            role="status"
            aria-label="Chargement des categories"
            className="grid grid-cols-1 xs:grid-cols-2 lg:grid-cols-5 place-items-center gap-4 w-full"
        >
            {Array.from({ length: 5 }).map((_, index) => (
                <Card
                    key={index}
                    className="p-0 overflow-hidden h-full w-full min-h-[150px] animate-pulse"
                    aria-hidden="true"
                >
                    <CardContent className="p-0">
                        <div className="flex flex-col gap-4 p-4 items-center">
                            <div className="h-4 w-2/3 bg-gray-300 rounded" />
                            <div className="h-4 w-4/5 bg-gray-300 rounded" />
                            <div className="flex flex-row gap-2 justify-end items-end w-full mt-4">
                                <div className="h-6 w-6 bg-gray-300 rounded" />
                                <div className="h-6 w-6 bg-gray-300 rounded" />
                            </div>
                        </div>
                    </CardContent>
                </Card>
            ))}
        </div>
    )
}