const statusStyles: Record<string, string> = {
    "EN_ATTENTE": 'bg-yellow-100 text-yellow-800 border-yellow-500',
    "EN ATTENTE": 'bg-yellow-100 text-yellow-800 border-yellow-500',
    "CONFIRMÉ": 'bg-green-100 text-green-800 border-green-500',
    "EXPÉDIÉ": 'bg-orange-100 text-orange-800 border-orange-500',
    "RETOURNÉ": 'bg-red-100 text-red-800 border-red-500',
    "ARCHIVÉ": 'bg-blue-100 text-blue-800 border-blue-500',
    "ANNULÉ": 'bg-gray-100 text-gray-800 border-gray-500',
};

export default function OrderStatus({status}:{
    status: string
}) {
    return(
        <div className={`px-4 py-0.5 border rounded-full ${statusStyles[status as keyof typeof statusStyles]}`}>
            <p>{status}</p>
        </div>
    )
}