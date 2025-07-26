import { TiLocation } from "react-icons/ti";
import { FaTshirt } from "react-icons/fa";
import Link from "next/link";
import Image from "next/image";

export default function WelcomeSection(){
    return(
        <section id="home" className=" relative mt-14 sm:mt-22 md:flex md:flex-row sm:justify-between max-w-screen border-[var(--text)] border-b">
            <div className="
            md:w-[27rem] bg-[var(--dark-red)] flex flex-row items-end
            bg-[url('/hero-image.svg')] h-full xs:max-h-72 md:max-h-full
            ">
                <div className="absolute bg-[var(--light)]/10 w-full h-full"></div>
                <Image
                src={'/hero.png'}
                height={1700}
                width={1700}
                alt="hero"
                className="object-scale-down h-full xs:max-h-72 md:max-h-full lg:-translate-x-46"
                />
            </div>
            <div className="md:w-2/3 xl:w-full flex flex-col justify-center gap-5 bg-[url('/dots-pattern.svg')] pb-8 px-4 border-t md:border-t-0 md:px- md:py-0">
                <div className="flex flex-col py-2 px-8 lg:px-16 gap-8">
                    <div className="flex flex-col justify-center items-center">
                        <div>
                            <h1 className=" text-3xl sm:text-4xl lg:text-[3.125rem] font-bold leading-relaxed">
                                مرحبًا بكم في محلات <span className="text-[var(--dark-red)]">النصيب</span>
                            </h1>
                        </div>
                        <p className="text-sm sm:text-lg">
                        متاجر متخصصة في تقديم ملابس شرعية وأنيقة للرجال والنساء.
                        </p>
                    </div>
                </div>
                <div className="flex flex-col sm:flex sm:flex-row  justify-center gap-4 md:gap-2 lg:gap-4 px-8 md:px-0 lg:px-8">
                    <Link 
                        href="/products"
                        className="
                        flex items-center justify-center gap-1
                        py-2 px-8 md:px-4 lg:px-8 rounded backdrop-blur-sm drop-shadow-sm 
                        border bg-[var(--blue)] text-white border-[var(--text)]
                        hover:bg-[var(--blue)]/90
                        "
                    >
                        <p>انتقل إلى المنتجات</p>
                        <FaTshirt />
                    </Link>
                    <Link 
                        href="/#selling-points"
                        className="
                        flex items-center justify-center gap-1
                        py-2 px-8 md:px-4 lg:px-8 rounded backdrop-blur-sm drop-shadow-sm 
                        border hover:bg-[var(--dark)]/5 border-[var(--text)]
                        "
                    >
                        <p>تصفح مواقع متاجرنا</p>
                        <TiLocation />
                    </Link>
                </div>
            </div>
        </section>
    )
}