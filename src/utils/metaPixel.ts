/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable @typescript-eslint/no-unsafe-function-type */
export const FB_PIXEL_ID = '861705993371015';

declare global {
    interface Window {
        fbq:Function;
    }
}   

export const pageview = () => {
    window.fbq("track", "PageView");
};

export const event = (name: any, options = {}) => {
    window.fbq("track", name, options);
};