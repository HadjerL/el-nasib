import { FaInstagram } from "react-icons/fa";
import { FaWhatsapp } from "react-icons/fa";
import { FaFacebook } from "react-icons/fa";
import { links } from "../home/nav-links";
import { FaTiktok } from "react-icons/fa";
import Image from "next/image";
import Link from "next/link";

export default function Footer(){
    return(
        <div className="
            py-10 px-4 sm:px-8 text-[var(--light)] bg-[var(--blue)]
            flex flex-col items-sart gap-8 border-t border-t-[var(--text)]
        ">
            <div className="
                bg-[var(--light)] py-4 rounded px-6 flex flex-row gap-10 justify-between items-center
            ">
                <Link href={'/'} className="focus:outline-none rounded">
                    <Image
                    src={'/Frame 2.png'}
                    priority
                    height={120}
                    width={120}
                    alt="logo"
                    className="focus:outline-none focus:ring-0"
                    />
                </Link>
                <ul className="sm:flex gap-2 sm:gap-5 text-[var(--text)]/90 ml-16 hidden">
                    <li>
                        <Link 
                            href={'https://www.instagram.com/hessam.Annassib23'}
                            target="_blank"
                            className="hover:text-[var(--dark-red)]"
                        >
                            <FaInstagram size={24}/>
                        </Link>
                    </li>
                    <li>
                        <Link 
                            href={'https://www.facebook.com/profile.php?id=100066694006521&mibextid=wwXIfr&rdid=W1kcBcMzsP7MjQeJ&share_url=https%3A%2F%2Fwww.facebook.com%2Fshare%2F1DjDTWNmvv%2F%3Fmibextid%3DwwXIfr#'}
                            target="_blank"
                            className="hover:text-[var(--dark-red)]"
                        >
                            <FaFacebook size={24}/>
                        </Link>
                    </li>
                    <li>
                        <Link 
                            href={'https://www.tiktok.com/@annassib'}
                            target="_blank"
                            className="hover:text-[var(--dark-red)]"
                        >
                            <FaTiktok size={24}/>
                        </Link>
                    </li>
                    <li>
                        <Link 
                            href={'https://api.whatsapp.com/send?phone=0558838105'}
                            target="_blank"
                            className="hover:text-[var(--dark-red)]"
                        >
                            <FaWhatsapp size={24}/>
                        </Link>
                    </li>
                </ul>
            </div>
            <div className="grid grid-cols-2 sm:flex sm:flex-row sm:gap-16">
                <ul className="flex flex-col sm:flex-row gap-5 ">
                    {links.map((link) => (
                        <Link
                            key={link.name}
                            href={link.href}
                            className="hover:text-[var(--dark-red)] duration-200"
                        >
                            {link.name}
                        </Link>
                    ))}
                </ul>
                <ul className="flex gap-2 sm:gap-5 sm:hidden">
                    <li>
                        <Link 
                            href={'https://www.instagram.com/hessam.Annassib23'}
                            target="_blank"
                            className="hover:text-[var(--dark-red)]"
                        >
                            <FaInstagram size={24}/>
                        </Link>
                    </li>
                    <li>
                        <Link 
                            href={'https://www.facebook.com/profile.php?id=100066694006521&mibextid=wwXIfr&rdid=W1kcBcMzsP7MjQeJ&share_url=https%3A%2F%2Fwww.facebook.com%2Fshare%2F1DjDTWNmvv%2F%3Fmibextid%3DwwXIfr#'}
                            target="_blank"
                            className="hover:text-[var(--dark-red)]"
                        >
                            <FaFacebook size={24}/>
                        </Link>
                    </li>
                    <li>
                        <Link 
                            href={'https://www.tiktok.com/@annassib'}
                            target="_blank"
                            className="hover:text-[var(--dark-red)]"
                        >
                            <FaTiktok size={24}/>
                        </Link>
                    </li>
                    <li>
                        <Link 
                            href={'https://api.whatsapp.com/send?phone=0558838105'}
                            target="_blank"
                            className="hover:text-[var(--dark-red)]"
                        >
                            <FaWhatsapp size={24}/>
                        </Link>
                    </li>
                </ul>
            </div>
        </div>
    )
}