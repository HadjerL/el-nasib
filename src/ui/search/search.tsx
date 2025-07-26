'use client'
import { useDebouncedCallback } from 'use-debounce';
import { PiMagnifyingGlass } from "react-icons/pi";
import { usePathname, useSearchParams, useRouter } from "next/navigation";
import { useRef, useState, useEffect, Suspense } from "react";
import SearchResults from '@/ui/search/search-results';

export default function Search(){
    const [isSearchInputOpen, setIsSearchInputOpen] = useState(false);
    const searchParams = useSearchParams();
    const { replace } = useRouter();
    const pathname = usePathname();
    const inputRef = useRef<HTMLInputElement>(null);
    const containerRef = useRef<HTMLDivElement>(null); // Ref for the container

    const handleSearch = useDebouncedCallback((term: string) => {
        console.log(`Searching... ${term}`);
    
        const params = new URLSearchParams(searchParams);
        params.set('page', '1');
        if(term){
            params.set('query', term);
        } else {
            params.delete('query');
        }
        replace(`${pathname}?${params.toString()}`);
    }, 300);

    const handleOpenSearchInput = () => {        
        setIsSearchInputOpen(!isSearchInputOpen);
        if (inputRef.current) {
            inputRef.current.value = '';
        }
    };

    // Close search input when clicking outside
    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (
                containerRef.current && 
                !containerRef.current.contains(event.target as Node)
            ) {
                setIsSearchInputOpen(false);
            }
        };

        document.addEventListener('mousedown', handleClickOutside);
        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, []);

    return (
        <div ref={containerRef}>
            <button 
                className="cursor-pointer hover:text-[var(--dark-red)]"
                onClick={handleOpenSearchInput}
            >
                <PiMagnifyingGlass className="text-xl"/>
            </button>
            <div className={`
                inset-0 p-5 top-[62.667px] bg-[var(--light)] h-fit flex flex-col gap-3
                sm:top-[85.667px] border-b sm:border-t ${isSearchInputOpen ? 'absolute' : 'hidden'}
            `}>
                <input 
                    type="text" 
                    placeholder="ابحث..." 
                    className="w-full border p-1.5 sm:p-3 placeholder:text-sm focus:outline-none focus:bg-gray-100"
                    onChange={(e) => handleSearch(e.target.value)}
                    ref={inputRef}
                />
                <Suspense>
                    <SearchResults setIsSearchInputOpen={setIsSearchInputOpen}/>
                </Suspense>
            </div>
        </div>
    );
}
