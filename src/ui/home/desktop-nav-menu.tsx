import { LinkItems } from "./nav-links"
import Link from "next/link"

export default function DesktopNavMenu(props: { links: LinkItems[] }) {
    const { links } = props
    return(
        <nav className="hidden sm:block">
                <ul className="sm:flex flex-row gap-5 items-center">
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
        </nav>
    )
}