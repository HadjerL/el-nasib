'use client';
import { useState, useRef, useEffect } from "react";
import { IoIosMenu, IoIosClose } from "react-icons/io";
import Link from "next/link";
import { LinkItems } from "./nav-links";

export default function MobileNavMenu(props: { links: LinkItems[] }) {
    const { links } = props;
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const menuRef = useRef<HTMLDivElement>(null);

    // Close menu when clicking outside
    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
                setIsMenuOpen(false);
            }
        };

        if (isMenuOpen) {
            document.addEventListener("mousedown", handleClickOutside);
        }

        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, [isMenuOpen]);

    return (
        <div className="sm:hidden" ref={menuRef}>
            <button
                className={`
                    cursor-pointer text-3xl flex justify-center items-center focus:outline-none
                    duration-300
                `}
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                aria-label={isMenuOpen ? "إغلاق القائمة" : "فتح القائمة"} // Accessible label
            >
                {isMenuOpen ? <IoIosClose /> : <IoIosMenu />}
            </button>
                <div
                    className={`
                        absolute top-[46.5px] -right-4
                        bg-[var(--light)] flex justify-center items-center
                        p-6 z-[1000] w-screen h-96 border
                        transition duration-400
                        ${isMenuOpen ? "translate-x-0" : "translate-x-full"}
                    `}
                >
                    <ul className="flex flex-col gap-4 justify-center items-center">
                        {links.map((link) => (
                            <Link
                                key={link.name}
                                href={link.href}
                                className="hover:text-green-600 duration-200"
                                onClick={() => setIsMenuOpen(false)} // Close menu on click
                            >
                                {link.name}
                            </Link>
                        ))}
                    </ul>
                </div>
        </div>
    );
}
