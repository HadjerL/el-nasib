// "use client";

// import { usePathname } from "next/navigation";
// import Script from "next/script";
// import { useEffect, useState } from "react";
// import * as pixel from "@/utils/metaPixel";

// interface FBProps {
//     eventId?: string
// }

// const FBPixel = ({ eventId }: FBProps) => {
//     const [loaded, setLoaded] = useState(false);
//     const pathname = usePathname();

//     useEffect(() => {
//         if (!loaded) return;

//         pixel.pageview();
//     }, [pathname, loaded]);

//     return (
//         <div>
//             <Script
//                 id="fb-pixel"
//                 src="/scripts/pixel.js"
//                 strategy="afterInteractive"
//                 onLoad={() => setLoaded(true)}
//                 data-pixel-id={eventId ? eventId : pixel.FB_PIXEL_ID}
//             />
//         </div>
//     );
// };

// export default FBPixel;


import Image from 'next/image';
import Script from 'next/script';
import React from 'react';

const FacebookPixel = () => {
    return (
        <>
        <Script
            strategy="afterInteractive"
            id="facebook-pixel"
            dangerouslySetInnerHTML={{
            __html: `
            !function(f,b,e,v,n,t,s)
            {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
            n.callMethod.apply(n,arguments):n.queue.push(arguments)};
            if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
            n.queue=[];t=b.createElement(e);t.async=!0;
            t.src=v;s=b.getElementsByTagName(e)[0];
            s.parentNode.insertBefore(t,s)}(window, document,'script',
            'https://connect.facebook.net/en_US/fbevents.js');
            fbq('init', process.env.NEXT_PUBLIC_FACEBOOK_PIXEL_ID);
            fbq('track', 'PageView');
            `
            }}
        />
        <noscript>
            <Image
            height={1}
            width={1}
            style={{ display: 'none' }}
            alt="facebook-pixel"
            src={`https://www.facebook.com/tr?id=${process.env.NEXT_PUBLIC_FACEBOOK_PIXEL_ID}&ev=PageView&noscript=1`}
            />
        </noscript>
        </>
    );
};

export default FacebookPixel;