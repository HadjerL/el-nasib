"use client";

import { TrendingUp } from "lucide-react";
import { Pie, PieChart, Cell, ResponsiveContainer } from "recharts";
import {
    Card,
    CardContent,
    CardDescription,
    CardFooter,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";
import { useEffect, useState } from "react";

interface StatusCount {
    statut: string;
    nombre: number;
}

const COLORS = [
    "#2c3e50", // EN_ATTENTE (Dark Blue)
    "#8e44ad", // CONFIRMÉ (Purple)
    "#e67e22", // EXPÉDIÉ (Orange)
    "#c0392b", // RETOURNÉ (Red)
    "#16a085", // ARCHIVÉ (Teal)
    "#f39c12", // ANNULÉ (Yellow-Orange)
];

export default function PieChartStatutCommandes() {
    const [commandesParStatut, setCommandesParStatut] = useState<StatusCount[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        async function fetchData() {
            try {
                const response = await fetch("/api/orders/status-count");
                const data = await response.json();
                const formattedData = data.map((item: { statut: string; nombre: string | number }) => ({
                    statut: item.statut,
                    nombre: Number(item.nombre),
                }));
                setCommandesParStatut(formattedData);
            } catch (error) {
                console.error("Error fetching data:", error);
            } finally {
                setLoading(false);
            }
        }

        fetchData();
    }, []);

    if (loading) {
        return (
            <Card>
                <CardContent className="h-[300px] flex items-center justify-center">
                    <div className="animate-pulse">Chargement des données...</div>
                </CardContent>
            </Card>
        );
    }

    if (commandesParStatut.length === 0) {
        return (
            <Card>
                <CardContent className="h-[300px] flex items-center justify-center">
                    <div>Aucune donnée disponible</div>
                </CardContent>
            </Card>
        );
    }

    const mostFrequentStatus = commandesParStatut.reduce((prev, current) =>
        prev.nombre > current.nombre ? prev : current
    ).statut;

    return (
        <Card>
            <CardHeader className="items-center pb-4">
                <CardTitle>Commandes par Statut</CardTitle>
                <CardDescription>
                    Répartition des commandes selon les différents statuts
                </CardDescription>
            </CardHeader>
            <CardContent className="pb-0 h-[250px]">
                <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                        <Pie
                            data={commandesParStatut}
                            dataKey="nombre"
                            nameKey="statut"
                            cx="50%"
                            cy="50%"
                            innerRadius={40}
                            outerRadius={80}
                            label={({ name, percent }) =>
                                `${name}: ${(percent * 100).toFixed(0)}%`
                            }
                            fontSize={12}
                            labelLine={false}
                        >
                            {commandesParStatut.map((entry, index) => (
                                <Cell
                                    key={`cell-${index}`}
                                    fill={COLORS[index % COLORS.length]}
                                />
                            ))}
                        </Pie>
                    </PieChart>
                </ResponsiveContainer>
            </CardContent>
            <CardFooter className="flex-col gap-2 text-sm">
                <div className="flex items-center gap-2 font-medium leading-none">
                    Le plus fréquent : {mostFrequentStatus}{" "}
                    <TrendingUp className="h-4 w-4" />
                </div>
            </CardFooter>
        </Card>
    );
}
