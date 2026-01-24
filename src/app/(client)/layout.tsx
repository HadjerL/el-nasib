import '@/ui/global.css'
import Footer from '@/ui/home/footer'
import NavBar from '@/ui/home/nav-bar'
import { Noto_Kufi_Arabic } from 'next/font/google'
import type { Metadata } from 'next'
// import FBPixel from '@/ui/common/FacebookPixel'
import dynamic from 'next/dynamic';
const FacebookPixel = dynamic(import('@/ui/common/FacebookPixel'));

const notoKufiArabic = Noto_Kufi_Arabic({
    weight: ['400', '700'],
    subsets: ['arabic'],
})

export const metadata: Metadata = {
    title: {
        default: 'موقع النصيب | اكتشف الأناقة المحتشمة',
        template: '%s | موقع النصيب',
    },
    description: 'اكتشف مجموعتنا الواسعة من الملابس الإسلامية والمحتشمة.',
    manifest: '/manifest.json',
    openGraph: {
        title: 'موقع النصيب | اكتشف الأناقة المحتشمة',
        description: 'تسوق ملابس إسلامية أنيقة ومحتشمة',
        url: 'https://annassib.com/',
        siteName: 'النصيب',
        locale: 'ar_DZ',
        type: 'website',
        images: [
        {
            url: 'https://annassib.com/og-image.png',
            width: 1200,
            height: 630,
            alt: 'صورة معاينة لموقع النصيب',
        },
        ],
    },
    twitter: {
        card: 'summary_large_image',
        title: 'موقع النصيب | اكتشف الأناقة المحتشمة',
        description: 'تسوق ملابس إسلامية أنيقة ومحتشمة',
        images: ['https://annassib.com/og-image.png'],
    },
};



export default function ClientLayout({
    children,
}: {
    children: React.ReactNode
}) {
    return (
        <html lang="ar" dir="rtl" className={`${notoKufiArabic.className}`}>
            <body className='max-w-screen overflow-x-hidden'>    
                {/* Layout UI */}
                <NavBar/>
                {/* Place children where you want to render a page or nested layout */}
                <main className='overflow-clip'>{children}</main>
                <Footer/>
                <FacebookPixel />
            </body>
        </html>
    )
}