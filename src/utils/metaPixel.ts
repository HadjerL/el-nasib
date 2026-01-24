/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable @typescript-eslint/no-unsafe-function-type */
export const FB_PIXEL_ID = process.env.NEXT_PUBLIC_FACEBOOK_PIXEL_ID;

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