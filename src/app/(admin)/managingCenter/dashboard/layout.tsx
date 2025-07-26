import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar"
import { decrypt } from "@/lib/session";
import { DashboardSideBar } from "@/ui/dashboard/common/side-bar"
import { cookies } from "next/headers";

type SessionPayload = {
  userId: string;
  role: "Admin" | "Moderateur";
  expiresAt: Date;
  firstName?: string;
  lastName?: string;
}


export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const cookie = (await cookies()).get("session")?.value;
  const session = await decrypt(cookie) as SessionPayload | null;
  
  return (
    <div className="">
      <SidebarProvider>
        <DashboardSideBar session={session} /> {/* Pass session data */}
        <section className="p-6 md:p-12 w-full overflow-x-hidden">
          <SidebarTrigger/>
          {children}
        </section>
      </SidebarProvider>
    </div>
  )
}