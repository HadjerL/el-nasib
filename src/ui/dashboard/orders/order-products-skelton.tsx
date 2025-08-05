import { Card } from "@/components/ui/card";

export default function OrderProductsSkeleton() {
    return (
        <div className="w-full grid gap-2 space-y-6 rounded-lg animate-pulse">
            {Array.from({ length: 2 }).map((_, idx) => (
                <Card key={idx} className="relative rounded-lg p-4 border flex flex-row gap-4">
                    {/* Image or Placeholder */}
                    <div className="w-[110px] h-[180px] bg-gray-300 rounded-lg" />

                    {/* Discount badge */}
                    <div className="absolute top-2 right-2 bg-gray-400 h-6 w-16 rounded-lg" />

                    {/* Text placeholders */}
                    <div className="flex-1 space-y-2">
                        <div className="h-4 w-2/3 bg-gray-300 rounded" />
                        <div className="flex gap-4">
                            <div className="h-3 w-1/4 bg-gray-200 rounded" />
                            <div className="h-3 w-1/4 bg-gray-200 rounded" />
                        </div>
                        <div className="h-3 w-1/3 bg-gray-200 rounded" />
                        <div className="h-3 w-2/3 bg-gray-300 rounded" />
                        <div className="h-3 w-5/6 bg-gray-200 rounded" />
                        <div className="h-3 w-4/6 bg-gray-200 rounded" />
                    </div>
                </Card>
            ))}
        </div>
    );
}
