import { IconType } from "react-icons/lib";
import {
    Card,
    CardContent,
    CardHeader,
    CardTitle,
} from "@/components/ui/card"
import { cn } from "@/lib/utils" // Assuming you have a utility class merger

interface GeneralStatCardProps {
    stat: string | number;
    title: string;
    Icon: IconType;
    iconColor?: string;
    statColor?: string;
    className?: string;
    trend?: 'up' | 'down' | 'neutral';
    trendValue?: string;
}

export default function GeneralStatCard({
    stat,
    title,
    Icon,
    iconColor = 'text-primary',
    statColor = 'text-foreground',
    className,
    trend,
    trendValue,
}: GeneralStatCardProps) {
    return (
        <Card className={cn("hover:shadow-md transition-shadow", className)}>
            <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
                <div>
                    <CardTitle className="text-sm font-medium text-muted-foreground">
                        {title}
                    </CardTitle>
                </div>
                <Icon className={cn("h-5 w-5", iconColor)} />
            </CardHeader>
            <CardContent>
                <div className="flex items-end gap-2">
                    <p className={cn("text-2xl font-bold", statColor)}>
                        {stat}
                    </p>
                    {trend && trendValue && (
                        <span className={cn(
                            "text-xs flex items-center",
                            trend === 'up' ? 'text-green-500' : 
                            trend === 'down' ? 'text-red-500' : 'text-muted-foreground'
                        )}>
                            {trend === 'up' ? '↑' : trend === 'down' ? '↓' : '→'} {trendValue}
                        </span>
                    )}
                </div>
            </CardContent>
        </Card>
    )
}