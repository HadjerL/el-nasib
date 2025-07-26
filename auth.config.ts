import type { NextAuthConfig } from 'next-auth';

export const authConfig = {
    pages: {
        signIn: '/managingCenter',
        
    },
    callbacks: {
        authorized({ auth, request: { nextUrl } }) {
            console.log('hnaa');
            const isLoggedIn = !!auth?.user;
            console.log("🚀 ~ authorized ~ isLoggedIn:", isLoggedIn)
            const isOnDashboard = nextUrl.pathname.startsWith('/managingCenter/dashboard');
            if (isOnDashboard) {
                if (isLoggedIn) return true;
                return false; // Redirect unauthenticated users to login page
            } else if (isLoggedIn) {
                return Response.redirect(new URL('/managingCenter/dashboard', nextUrl));
            }
            return true;
        },
    },
    providers: []
} satisfies NextAuthConfig;