import { FaInstagram } from "react-icons/fa";
import { FaWhatsapp } from "react-icons/fa";
import { FaFacebook } from "react-icons/fa";
import { FaTiktok } from "react-icons/fa";
import LinkCard from "./link-card";

export default function ContactUs(){
    const links = [
        { link: 'https://www.instagram.com/hessam.Annassib23', title: 'Instagram', userName:'@hessam.annassib23', Icon: FaInstagram },
        { link: 'https://www.facebook.com/profile.php?id=100066693006521&mibextid=wwXIfr&rdid=W1kcBcMzsP7MjQeJ&share_url=https%3A%2F%2Fwww.facebook.com%2Fshare%2F1DjDTWNmvv%2F%3Fmibextid%3DwwXIfr#', title: 'Facebook', userName:'النصيب للألبسة الرجالية بالمدية', Icon: FaFacebook },
        { link: 'https://www.tiktok.com/@annassib', title:'TikTok', userName:'@annassib', Icon: FaTiktok },
        { link: 'https://api.whatsapp.com/send?phone=0558838105', title: "WhatsApp", userName:'+213558838105', Icon: FaWhatsapp },
    ]

    return(
        <section id="contact-us" className="
            py-10 px-4 sm:px-8
            flex flex-col items-sart gap-8
        ">
            <div className="py-4 px-6 sm:px-16 text-center">
                <h2 className="text-xl sm:text-2xl">تصفح أحدث منتجاتنا</h2>
                <p className="text-sm sm:text-base text-[var(--text)]/80 mt-2">
                    تابعنا على مواقع التواصل الاجتماعي للتعرف على أحدث العروض والمنتجات
                </p>
            </div>
            <ul className="flex flex-col sm:grid sm:grid-cols-2 sm:p-8 justify-around gap-5 ">
                {
                    links.map((link) => (
                        <LinkCard 
                            key={link.link} 
                            link={link.link}
                            title={link.title}
                            userName={link.userName}
                            Icon={link.Icon}
                        />
                    ))
                }
            </ul>
        </section>
    )
}