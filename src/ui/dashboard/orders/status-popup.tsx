import { useState, useRef, useEffect } from "react";
import OrderStatus from "./status";
import StatusForm from "./status-form";
import { orderStatuses } from "@/drizzle/schema/order/order";
import { z } from "zod";

export const statusSchema = z.object({
    status: z.enum(orderStatuses),
    quantities: z.array(
        z.object({
            id: z.string(),
            quantity: z.number().optional(),
        }
    )),
});

export default function StatusPopup({ 
    id,
    status,
    quantity,
    names,
}: { 
    id: string,
    status: z.infer<typeof statusSchema>["status"]
    quantity: number[],
    names: { id: string, name: string; color: string, size: string }[],
}) {
    const [open, setOpen] = useState(false);
    const popupRef = useRef<HTMLDivElement>(null);

    const disabled = status === "ARCHIVÉ" || status === "ANNULÉ" || status === 'RETOURNÉ';

    useEffect(() => {
        function handleClickOutside(event: MouseEvent) {
            const target = event.target as HTMLElement;
            // Ignore clicks inside dropdown options
            if (
                target.closest('[role="option"]') || 
                target.closest('[data-slot="select-item"]')
            ) {
                return;
            }
    
            if (popupRef.current && !popupRef.current.contains(target)) {
                setOpen(false);
            }
        }
    
        if (open) {
            document.addEventListener("mousedown", handleClickOutside);
        }
    
        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, [open]);
    
    

    return (
        <div className="relative" ref={popupRef}>
            <button 
                onClick={() => setOpen(!open)}
                className={`${disabled ? 'cursor-not-allowed' : 'cursor-pointer'}`}
                disabled={disabled}
            >
                <OrderStatus status={status} />
            </button>
            {open && (
                <div className="absolute z-50">
                    <StatusForm names={names} quantity={quantity} setOpen={setOpen} id={id} status={status} />
                </div>
            )}
        </div>
    );
}
