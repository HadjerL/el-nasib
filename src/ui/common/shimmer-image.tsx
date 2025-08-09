import { useState } from "react";
import Image from "next/image";

interface ShimmerImageProps extends React.ComponentProps<typeof Image> {
    src: string;
    alt: string;
}

export default function ShimmerImage({ src, alt, ...props }: ShimmerImageProps) {
const [loading, setLoading] = useState(true);

    return (
        <div className="relative">
        {/* {loading && (
            // <div className="absolute inset-0 animate-pulse bg-red-200" />
        )} */}
        <Image
            src={src}
            alt={alt}
            {...props}
            onLoad={() => setLoading(false)}
        />
        </div>
    );
}
