// components/admin/ChartSkeleton.tsx
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

export default function ChartSkeleton() {
  return (
    <section className="space-y-6">
      <div>
        <h1 className="font-semibold text-2xl">Aperçu général</h1>
      </div>

      {/* Stat Cards Skeletons */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 animate-pulse">
        {[...Array(4)].map((_, index) => (
          <Card key={index} className="h-[150px]">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="h-4 w-24 bg-gray-300 rounded" />
              <div className="h-5 w-5 bg-gray-300 rounded-full" />
            </CardHeader>
            <CardContent>
              <div className="h-6 w-16 bg-gray-200 rounded" />
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Chart Skeletons */}
      <div>
        <h2>Commandes</h2>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mt-4 animate-pulse">
          {[...Array(2)].map((_, index) => (
            <Card key={index}>
              <CardHeader>
                <CardTitle className="h-4 w-40 bg-gray-200 rounded" />
              </CardHeader>
              <CardContent className="h-[250px] bg-gray-100 rounded" />
              <div className="p-4">
                <div className="h-3 w-36 bg-gray-200 rounded mb-2" />
                <div className="h-3 w-24 bg-gray-200 rounded" />
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}