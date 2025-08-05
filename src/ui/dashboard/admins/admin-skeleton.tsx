export default function AdminTableSkeleton() {
    return (
        <div className="overflow-x-auto w-full">
            <table className="w-full border-collapse rounded-t-lg overflow-hidden">
                <thead>
                    <tr className="bg-primary text-white">
                        {["Nom", "Prénom", "Numéro de téléphone", "Rôle", "Modifier", "Supprimer"].map((header) => (
                            <th
                                key={header}
                                className="py-3 px-4 text-left text-sm font-medium"
                            >
                                {header}
                            </th>
                        ))}
                    </tr>
                </thead>
                <tbody>
                    {[...Array(5)].map((_, i) => (
                        <tr key={i} className="border-b last:border-b-0">
                            {[...Array(6)].map((_, j) => (
                                <td key={j} className="py-3 px-4">
                                    <div className="h-4 bg-gray-200 rounded animate-pulse w-3/4" />
                                </td>
                            ))}
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}
