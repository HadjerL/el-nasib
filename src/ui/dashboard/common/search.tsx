'use client'
import { Input } from "@/components/ui/input";
import { usePathname, useSearchParams, useRouter } from "next/navigation";
import { useDebouncedCallback } from "use-debounce";

export default function Search(props:{
    placeholder: string,
}) { // Translated component name
    const searchParams = useSearchParams();
    const pathname = usePathname();
    const { replace } = useRouter();

    const { placeholder } = props;

    const handleChange = useDebouncedCallback((value: string) => {
        console.log('Recherche en cours... ', value); // Translated log message

        const params = new URLSearchParams(searchParams)
        params.set('page', '1');
        if (value) {
            params.set('query', value);
        } else {
            params.delete('query');
        }
        replace(`${pathname}?${params.toString()}`);
    }, 300);

    return (
        <div className="w-full">
            <Input 
                placeholder={placeholder} // Translated placeholder
                className="w-full"
                onChange={(e) => handleChange(e.target.value)}
            />
        </div>
    );
}
