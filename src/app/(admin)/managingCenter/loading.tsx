export default function Loading() {
    return (
        <div className="flex flex-col items-center justify-center h-screen w-full bg-white text-gray-700">
            <div className="relative w-16 h-16 mb-4">
                <div 
                    style={{ borderColor: 'var(--dark-blue)', borderTopColor: 'transparent' }}
                    className="absolute inset-0 rounded-full border-4 border-blue-500 border-t-transparent animate-spin"
                ></div>
                <div className="absolute inset-0 rounded-full border-4 border-blue-200 opacity-30"></div>
            </div>
            <p className="text-lg font-medium animate-pulse">Chargement...</p>
        </div>
    );
}
