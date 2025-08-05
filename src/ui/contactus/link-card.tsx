import Link from "next/link";
import { IconType } from "react-icons/lib";


export default function LinkCard(props: {
    link: string,
    title: string,
    userName: string,
    Icon: IconType,
}){
    const { link, title, userName, Icon } = props
    return(
        <li className="relative flex flex-col gap-5 items-center text-center border border-[var(--text)] p-5 bg-[url('/dots-pattern.svg')]">
            <div className="absolute top-0 right-0 w-0 sm:w-1/6 z-0 h-full bg-[var(--dark-red)] bg-[url('/hero-image.svg')]">
                {/* <div className="absolute bg-[var(--light)]/10 w-full h-full"></div> */}
            </div>
            <Link 
                href={link}
                target="_blank"
                className="flex flex-col gap-2 items-center z-10"
            >
                <div className="bg-[var(--dark-red)] p-5 rounded-full z-10">
                    <Icon size={50} className="text-[var(--light)]"/>
                </div>
                <div className="text-zinc-800">
                    <p className="text-lg z-10">{title}</p>
                    <p className="text-lg z-10 font-semibold" dir="ltr">{userName}</p>
                </div>
            </Link>
        </li>
    )
}