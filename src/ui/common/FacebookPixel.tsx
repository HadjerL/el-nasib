"use client";

import { usePathname } from "next/navigation";
import Script from "next/script";
import { useEffect, useState } from "react";
import * as pixel from "@/utils/metaPixel";

interface FBProps {
    eventId?: string
}

const FBPixel = ({ eventId }: FBProps) => {
    const [loaded, setLoaded] = useState(false);
    const pathname = usePathname();

    const id = eventId || pixel.FB_PIXEL_ID;

    useEffect(() => {
        if (!loaded) return;

        pixel.pageview();
    }, [pathname, loaded]);

    return (
        <div>
            <Script id="fb-pixel-config" strategy="beforeInteractive">
                {`window.FB_PIXEL_ID = "${id}";`}
            </Script>
            <Script
                id="fb-pixel"
                src="/scripts/pixel.js"
                strategy="afterInteractive"
                onLoad={() => setLoaded(true)}
            />
        </div>
    );
};

export default FBPixel;