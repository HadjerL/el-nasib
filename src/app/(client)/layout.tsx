import '@/ui/global.css'
import Footer from '@/ui/home/footer'
import NavBar from '@/ui/home/nav-bar'
import { Noto_Kufi_Arabic } from 'next/font/google'

const notoKufiArabic = Noto_Kufi_Arabic({
    weight: ['400', '700'],
    subsets: ['arabic'],
})

export default function ClientLayout({
    children,
}: {
    children: React.ReactNode
}) {
    return (
        <div lang="ar" dir="rtl" className={`${notoKufiArabic.className} overflow-x-hidden`}>
            {/* Layout UI */}
            <NavBar/>
            {/* Place children where you want to render a page or nested layout */}
            <main className='overflow-clip'>{children}</main>
            <Footer/>
        </div>
    )
}