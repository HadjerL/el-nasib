/* eslint-disable @typescript-eslint/no-explicit-any */
export {};

declare global {
    interface Window {
        fbq: (
            type: string, 
            action: string, 
            params?: Record<string, unknown>
        ) => void;
        _fbq: any; 
    }
}
