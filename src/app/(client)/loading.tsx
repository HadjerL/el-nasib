import Image from "next/image";

export default function Loading() {
    return (
        <div className="flex flex-col items-center justify-center h-screen w-screen bg-white gap-4">
        {/* Spinner */}
        <div className="relative">
            <div 
                style={{ borderColor: 'var(--dark-red)', borderTopColor: 'transparent' }}
                className="h-20 w-20 rounded-full border-8 border-[var(--dark-red)] border-t-transparent animate-spin shadow-lg" 
            />
            {/* Optional inner dot */}
            <div className="absolute top-1/2 left-1/2 h-4 w-4 -translate-x-1/2 -translate-y-1/2 bg-[var(--dark-red)] rounded-full" />
        </div>

        {/* Brand name or logo */}
        {/* You can replace the <p> with <Image /> if you want to show a logo */}
        <p className="text-xl font-semibold text-[var(--dark-red)]">النصيب</p>

        {/* Animated Loading text */}
        <div className="text-gray-600 text-sm tracking-wide animate-pulse">
            جاري التحميل...
        </div>
        </div>
    );
}
