import '@/ui/global.css'


export default function AdminLayout({
    children,
}: {
    children: React.ReactNode,
}) {
    return (
        <div lang="fr" dir="ltr">
            {/* Layout UI */}
            {/* Place children where you want to render a page or nested layout */}
            <main className='text-gray-800 overflow-clip'>
                {children}
            </main>
        </div>
    )
}