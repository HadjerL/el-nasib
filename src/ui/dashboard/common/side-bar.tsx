'use client';
import { MdOutlineAdminPanelSettings } from "react-icons/md";
import { MdPhotoSizeSelectSmall } from "react-icons/md";
import { TbShoppingBagDiscount } from "react-icons/tb";
import { HiOutlineColorSwatch } from "react-icons/hi";
import { IoPricetagsOutline } from "react-icons/io5";
import { IoShirtOutline } from "react-icons/io5";
import { BiCategoryAlt } from "react-icons/bi";
import { Home, 
  // Settings
} from "lucide-react";
import { TbInvoice } from "react-icons/tb";
import { FaRegUser } from "react-icons/fa";
import { FaStore } from "react-icons/fa";

import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { logout } from "@/lib/actions";
import { usePathname } from 'next/navigation';


const items = [
  {
    title: "Accueil", 
    url: "/managingCenter/dashboard",
    icon: Home,
  },
  {
    title: "Admins", 
    url: "/managingCenter/dashboard/admins",
    icon: MdOutlineAdminPanelSettings,
  },
  {
    title: "Utilisateurs", 
    url: "/managingCenter/dashboard/users",
    icon: FaRegUser,
  },
  {
    title: "Produits", 
    url: "/managingCenter/dashboard/products",
    icon: IoShirtOutline,
  },
  {
    title: "Commandes", 
    url: "/managingCenter/dashboard/orders",
    icon: TbInvoice,
  },
  {
    title: "Catégories", 
    url: "/managingCenter/dashboard/categories",
    icon: BiCategoryAlt,
  },
  {
    title: "Marques", 
    url: "/managingCenter/dashboard/brands",
    icon: IoPricetagsOutline,
  },
  {
    title: "Couleurs", 
    url: "/managingCenter/dashboard/colors",
    icon: HiOutlineColorSwatch,
  },
  {
    title: "Tailles", 
    url: "/managingCenter/dashboard/size-groups",
    icon: MdPhotoSizeSelectSmall,
  },
  {
    title: "Promotions", 
    url: "/managingCenter/dashboard/discounts",
    icon: TbShoppingBagDiscount,
  },
  {
    title: "Points de vente", 
    url: "/managingCenter/dashboard/selling-points",
    icon: FaStore,
  },
  // {
  //   title: "Paramètres", 
  //   url: "#",
  //   icon: Settings,
  // },
];

type SessionPayload = {
  userId: string;
  role: "Admin" | "Moderateur";
  expiresAt: Date;
  firstName?: string;
  lastName?: string;
}


export function DashboardSideBar({ session }: { session?: SessionPayload | null }) {
  const pathname = usePathname();
  
  const filteredItems = items.filter(item => {
    if (item.title === "Accueil" || item.title === "Admins") {
      return session?.role === "Admin";
    }
    return true;
  });

  return (
    <Sidebar>
      <SidebarHeader />
      <SidebarContent>
        <SidebarHeader>
          <div className="text-center">
            {(session?.lastName && session?.firstName) ? 
              `${session.lastName} ${session.firstName}` : "Guest"}
          </div>
        </SidebarHeader>
        
        <SidebarGroup />
        <SidebarGroupLabel className="flex justify-center mb-4">
          <Image
            src={'/Frame 2.png'}
            priority
            height={120}
            width={120}
            alt="logo"
            className="focus:outline-none focus:ring-0"
          />
        </SidebarGroupLabel>
        
        <SidebarContent className="px-8">
          <SidebarMenu>
            {filteredItems.map((item) => (
              <SidebarMenuItem key={item.url}>
                <SidebarMenuButton 
                  asChild
                  isActive={pathname === item.url}
                >
                  <a href={item.url}>
                    <item.icon className="w-5 h-5" />
                    <span>{item.title}</span>
                  </a>
                </SidebarMenuButton>
              </SidebarMenuItem>
            ))}
          </SidebarMenu>
        </SidebarContent>
        
        <SidebarGroup />
      </SidebarContent>
      
      <SidebarFooter>
        <SidebarMenu>
          <SidebarMenuItem>
            <Button onClick={() => logout()} className="w-full">
              Sign out
            </Button>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
    </Sidebar>
  )
}