export default function UsersColumnsSkeleton({
    columns,
    rowCount = 6,
}: {
    columns : string[]
    columnCount?: number
    rowCount?: number
}) {
return (
        <div className="rounded-md border overflow-x-auto">
        <table className="w-full table-auto">
            <thead>
            <tr className="">
                {
                    columns.map(column => (
                        <th key={column} className="p-4 text-left text-sm font-medium">
                            {column}
                        </th>
                    ))
                }
            </tr>
            </thead>
            <tbody>
            {Array.from({ length: rowCount }).map((_, rowIdx) => (
                <tr key={rowIdx} className="border-t">
                {Array.from({ length: columns.length }).map((_, colIdx) => (
                    <td key={colIdx} className="p-4">
                    <div className="h-4 w-full bg-gray-200 rounded animate-pulse" />
                    </td>
                ))}
                </tr>
            ))}
            </tbody>
        </table>
        </div>
    )
}
