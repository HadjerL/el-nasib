export default function AppLayout({
    children,
}: {
    children: React.ReactNode,
}) {
    
    return (
        // <html lang="en">
        //     <body className="max-w-screen overflow-x-hidden">
        //         {children}
        //     </body>
        // </html>
        <>{children}</>
    )
}