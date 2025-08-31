"use client";

import { Calendar, Home, Inbox, Search, Settings } from "lucide-react";

import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useTranslations } from "next-intl";
import { getTranslation } from "@/utils/formatters";

// Menu items.
const items = [
  {
    title: "Overview",
    url: "/",
    icon: Home,
  },
  // {
  //   title: "Current Ward",
  //   url: "wards/WARD-A",
  //   icon: Inbox,
  // },
  {
    title: "Robot",
    url: "robot",
    icon: Search,
  },
  {
    title: "Settings",
    url: "settings",
    icon: Settings,
  },
];

export function AppSidebar() {
  const paths = usePathname();
  const path = paths.split("/")[3] || "/";

  const translate = useTranslations("Dashboard");

  return (
    <Sidebar>
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>HWAMS</SidebarGroupLabel>
          <SidebarGroupContent className="bg-transparent space-y-4">
            <SidebarMenu >
              {items.map((item) => (
                <SidebarMenuItem
                  key={item.title}
                  className={`
                    ${
                    path.toLowerCase().match(item.url) ? "border-2 rounded-sm" : ""
                  } `}
                >
                  <SidebarMenuButton asChild >
                    <Link href={`/dashboard/${item.url}`}>
                      <item.icon />
                      <span>  {getTranslation(item.title, translate)}</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
    </Sidebar>
  );
}
