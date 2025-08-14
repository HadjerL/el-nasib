import { TSellingPoint } from "@/drizzle/schema/store/selling-points";
import { MdOutlineMailOutline } from "react-icons/md";
import { IoLocationOutline } from "react-icons/io5";
import { IoLogoWhatsapp } from "react-icons/io5";

export default function SellingPointCard(props:{ sellingPoint: TSellingPoint }){
    const { sellingPoint } = props;
    return(
        <div className="border">
            <div className="py-8 px-4 sm:px-8 flex flex-col gap-5 text-center">
                <h3 className="text-[var(--blue)] text-xl font-bold">{sellingPoint.name}</h3>
                <div className="flex flex-col gap-1">
                    <div className="flex flex-row items-start justify-center gap-1">
                        <IoLocationOutline className="text-xl min-w-5"/>
                        <p className="text-sm sm:text-base">
                            {sellingPoint.location}
                        </p>
                    </div>
                    <div className="flex flex-row items-start justify-center sm:gap-1">
                        <IoLogoWhatsapp className="text-xl"/>
                        <p className="text-sm sm:text-base" dir="ltr">{sellingPoint.phoneNumber}</p>
                    </div>
                    {/* <div className="flex flex-row items-start justify-center sm:gap-1">
                        <MdOutlineMailOutline className="text-xl"/>
                        <p className="text-sm sm:text-base" dir="ltr">{sellingPoint.email}</p>
                    </div> */}
                </div>
                {/* {!!sellingPoint.email && <p>{sellingPoint.email}</p>} */}
            </div>
            <iframe
                src={sellingPoint.gmUrl}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="border-0 w-full"
            />
        </div>
    )
}