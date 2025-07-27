import '@/ui/global.css'
import { Metadata } from 'next'

export const metadata : Metadata = {
    title: {
        default: 'Administration Annassib | Tableau de bord',
        template: '%s | Administration Annassib',
    },
    description: "Tableau de bord pour gérer le site Annassib, où vous pouvez administrer le contenu, les produits, les catégories et les marques.",
    keywords: ['Annassib', 'Tableau de bord', 'Administration', 'Gestion de contenu', 'Produits', 'Catégories', 'Marques'],
    manifest: '/manifest.json',
    openGraph: {
        title: 'Administration Annassib | Tableau de bord',
        description: "Tableau de bord pour gérer le site Annassib, où vous pouvez administrer le contenu, les produits, les catégories et les marques.",
        url: 'https://annassib.com/managingCenter',
        siteName: 'Annassib',
        locale: 'fr_FR',
    },
}

export default function AdminLayout({
    children,
}: {
    children: React.ReactNode,
}) {
    return (
        <html lang="fr" dir="ltr">
            {/* Layout UI */}
            <body>
                <main className='text-gray-800 overflow-clip'>
                    {children}
                </main>
            </body>
        </html>
    )
}