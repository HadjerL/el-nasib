"use client"

import { TrendingUp, Filter, Calendar, Clock } from "lucide-react"
import { Bar, BarChart, CartesianGrid, XAxis, YAxis } from "recharts"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart"
import { useEffect, useState } from "react"
import { format } from "date-fns"
import { fr } from "date-fns/locale"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuCheckboxItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Button } from "@/components/ui/button"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"

interface CountData {
  period: string
  count: number
  periodName: string
}

const statusOptions = [
  { value: 'EN_ATTENTE', label: 'En attente' },
  { value: 'CONFIRMÉ', label: 'Confirmé' },
  { value: 'EXPÉDIÉ', label: 'Expédié' },
  { value: 'RETOURNÉ', label: 'Retourné' },
  { value: 'ARCHIVÉ', label: 'Archivé' },
  { value: 'ANNULÉ', label: 'Annulé' },
]

const dayNames = [
  "Di", // 0 (Sunday)
  "Lu",    // 1 (Monday)
  "Ma",    // 2 (Tuesday)
  "Me", // 3 (Wednesday)
  "Je",    // 4 (Thursday)
  "Ve", // 5 (Friday)
  "Sa"    // 6 (Saturday)
]

export function OrderTimeBarChart() {
  const [data, setData] = useState<CountData[]>([])
  const [loading, setLoading] = useState(true)
  const [totalOrders, setTotalOrders] = useState(0)
  const [selectedStatuses, setSelectedStatuses] = useState<string[]>([])
  const [viewMode, setViewMode] = useState<'monthly' | 'daily'>('monthly')

  useEffect(() => {
    async function fetchData() {
      try {
        // Build query params
        const params = new URLSearchParams()
        if (selectedStatuses.length > 0) {
          selectedStatuses.forEach(status => params.append('status', status))
        }

        const response = await fetch(`/api/orders/${viewMode}-count?${params.toString()}`)
        const result = await response.json()
        
        let transformedData = result.map((item: { period: string; count: number }) => {
          if (viewMode === 'monthly') {
            // Fix for month names - parse YYYY-MM format correctly
            const [year, month] = item.period.split('-')
            const date = new Date(parseInt(year), parseInt(month) - 1, 1)
            return {
              ...item,
              periodName: format(date, 'MMMM yyyy', { locale: fr }).split(' ')[0] // Added year for clarity
            }
          } else {
            // Fix for day names - PostgreSQL returns 1-7 (Sunday-Saturday)
            const dayIndex = parseInt(item.period) - 1 // Convert to 0-6 index
            return {
              ...item,
              periodName: dayNames[dayIndex] || "Inconnu"
            }
          }
        })
        // Sort data appropriately
        transformedData = transformedData.sort((a: CountData, b: CountData) => {
          if (viewMode === 'monthly') {
            return a.period.localeCompare(b.period) // Sort chronologically
          } else {
            return parseInt(a.period) - parseInt(b.period) // Sort by day number (1-7)
          }
        })
        
        const total = transformedData.reduce((sum: number, item: { period: string; count: number }) => sum + item.count, 0)
        

        setData(transformedData)
        setTotalOrders(total)
      } catch (error) {
        console.error("Error fetching order data:", error)
      } finally {
        setLoading(false)
      }
    }

    fetchData()
  }, [selectedStatuses, viewMode])

  const toggleStatus = (status: string) => {
    setSelectedStatuses(prev => 
      prev.includes(status) 
        ? prev.filter(s => s !== status) 
        : [...prev, status]
    )
  }

  if (loading) {
    return (
      <Card>
        <CardContent className="h-[300px] flex items-center justify-center">
          <div className="animate-pulse">Chargement des données...</div>
        </CardContent>
      </Card>
    )
  }

  if (totalOrders ==  0) {
    return (
        <Card>
            <CardContent className="h-[300px] flex items-center justify-center">
                <div>Aucune donnée disponible</div>
            </CardContent>
        </Card>
    );
  }
  const lastPeriodCount = data.length > 0 ? data[data.length - 1].count : 0
  const maxDayCount = viewMode === 'daily' && data.length > 0 
    ? data.reduce((max, item) => item.count > max.count ? item : max, data[0]) 
    : null

  const maxDays = viewMode === 'daily' && maxDayCount
    ? data.filter(item => item.count === maxDayCount.count).map(item => item.periodName)
    : []

  return (
    <Card>
      <CardHeader>
        <div className="flex justify-between items-start">
          <div>
            <CardTitle>
              {viewMode === 'monthly' ? 'Commandes par Mois' : 'Commandes par Jour de la Semaine'}
            </CardTitle>
            <CardDescription>
              {totalOrders} commandes au total
              {selectedStatuses.length > 0 && (
                <span className="text-muted-foreground ml-2">
                  (Filtré: {selectedStatuses.map(s => 
                    statusOptions.find(o => o.value === s)?.label).join(', ')})
                </span>
              )}
            </CardDescription>
          </div>
          <div className="flex gap-2">
            <ToggleGroup 
              type="single" 
              value={viewMode}
              onValueChange={(value) => {
                if (value === 'monthly' || value === 'daily') {
                  setViewMode(value)
                }
              }}
              variant="outline"
              size="sm"
            >
              <ToggleGroupItem value="monthly" aria-label="Monthly view">
                <Calendar className="h-4 w-4" />
              </ToggleGroupItem>
              <ToggleGroupItem value="daily" aria-label="Daily view">
                <Clock className="h-4 w-4" />
              </ToggleGroupItem>
            </ToggleGroup>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline" size="sm">
                  <Filter className="mr-2 h-4 w-4" />
                  Statut
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="w-56">
                {statusOptions.map((status) => (
                  <DropdownMenuCheckboxItem
                    key={status.value}
                    checked={selectedStatuses.includes(status.value)}
                    onCheckedChange={() => toggleStatus(status.value)}
                  >
                    {status.label}
                  </DropdownMenuCheckboxItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <ChartContainer config={{}}>
          <BarChart
            data={data}
            margin={{ top: 20, right: 30, left: 20, bottom: 5 }}
            width={500}
            height={300}
          >
            <CartesianGrid vertical={false} strokeDasharray="3 3" />
            <XAxis 
              dataKey="periodName"
              tickLine={false}
              axisLine={false}
              tick={{ fontSize: 12 }}
            />
            <YAxis 
              tickLine={false}
              axisLine={false}
              tick={{ fontSize: 12 }}
            />
            <ChartTooltip
              cursor={false}
              content={<ChartTooltipContent hideLabel />}
            />
            <Bar 
              dataKey="count" 
              name="Commandes"
              radius={[4, 4, 0, 0]}
              fill="hsl(var(--primary))"
            />
          </BarChart>
        </ChartContainer>
      </CardContent>
      <CardFooter className="flex-col items-start gap-2 text-sm">
        <div className="flex gap-2 font-medium leading-none">
            {viewMode === 'monthly' ? `Dernier mois: ${lastPeriodCount} commandes` : `Jour(s) avec le plus de commandes: ${maxDays}`} <TrendingUp className="h-4 w-4" />
        </div>
        <div className="leading-none text-muted-foreground">
          Mis à jour: {format(new Date(), 'PP', { locale: fr })}
        </div>
      </CardFooter>
    </Card>
  )
}