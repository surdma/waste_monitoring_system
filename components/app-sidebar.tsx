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

// Menu items.
const items = [
  {
    title: "Overview",
    url: "/",
    icon: Home,
  },
  {
    title: "Wards",
    url: "wards",
    icon: Inbox,
  },
  {
    title: "Activities",
    url: "activities",
    icon: Calendar,
  },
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
  return (
    <Sidebar>
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>HWAMS</SidebarGroupLabel>
          <SidebarGroupContent className="bg-transparent gap-2">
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
                      <span>{item.title}</span>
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
