"use client";

import * as React from "react";
import { Bot, LanguagesIcon, Moon, LogOut, User, Settings } from "lucide-react";

import { navigationMenuTriggerStyle } from "@/components/ui/navigation-menu";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { useTheme } from "next-themes";
import { useLocale, useTranslations } from "next-intl";
import { usePathname, useRouter } from "@/i18n/navigation";
import { NotificationSheet } from "./notification-sheet";
import { toast } from "sonner";

import { Separator } from "@radix-ui/react-separator";
import { motion } from "motion/react";
import { SidebarTrigger, useSidebar } from "./ui/sidebar";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useSettingStore } from "@/stores/useSettingStore";
import { useIsMobile } from "@/hooks/use-mobile";
import { useRobotStore } from "@/stores/useRobotStore";
import { getTranslation } from "@/utils/formatters";
import { useUserStore } from "@/stores/userStore";
import useUser from "@/hooks/use-user";

const locales = [
  { code: "en", name: "English" },
  { code: "ha", name: "Hausa" },
  { code: "yo", name: "Yoruba" },
  { code: "ig", name: "Igbo" },
  { code: "pi", name: "Nigerian Pidgin" },
  { code: "es", name: "Spanish" },
];

export default function Navbar() {
  const { theme, setTheme } = useTheme();
  const isDark = theme == "dark";

  const { robot } = useRobotStore();
  const { user } = useUserStore();
  const { logout } = useUser();
  const translate = useTranslations("Dashboard");

  const router = useRouter();
  const pathname = usePathname();
  const [isPending, startTransition] = React.useTransition();
  const { isMobileMenuOpen, setMobileMenu } = useSettingStore();

  const isMobile = useIsMobile();

  const currentLocale = useLocale();

  const handleLogout = async () => {
    try {
      await logout();
      toast.success(translate("logged_out_successfully"));
    } catch (error) {
      toast.error(translate("failed_to_logout"));
    }
  };

  const getUserInitials = () => {
    if (!user?.full_name) return "U";
    return user.full_name
      .split(" ")
      .map((name) => name[0])
      .join("")
      .toUpperCase()
      .slice(0, 2);
  };

  const handleLocaleChange = (newLocale: string) => {
    if (currentLocale === newLocale) return;
    startTransition(() => {
      router.push(pathname, { locale: newLocale });
    });
  };

  const headerWidth = useSidebar().open ? "sm:pr-[1rem]" : "sm:pr-[17rem]";

  return (
    <motion.header
      animate={["hidden", "visible"]}
      className={`fixed top-0 h-16 backdrop-blur-xl border-b flex items-center justify-between px-6 w-full z-50 ${headerWidth}`}
    >
      <div className="flex items-center space-x-4">
        <div>
          <SidebarTrigger size={"icon"} />
        </div>
        <div className="flex items-center space-x-3">
          <div className="hidden sm:flex w-8 h-8 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-lg items-center justify-center">
            <Bot className="w-5 h-5 text-white" />
          </div>
          <div>
            <h1 className="text-lg font-semibold">{translate("hwams")}</h1>
            <p className="text-xs text-slate-400">
              {getTranslation(
                "Autonomous Waste Activities Monitoring System",
                translate
              )}
            </p>
          </div>
        </div>
      </div>

      <div className="flex flex-1 justify-end items-center space-x-4">
        {/* Global Stats */}
        <div className="hidden sm:flex items-center space-x-6 text-sm">
          <div className="flex items-center space-x-2">
            <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
            <span className="">{getTranslation(robot?.mode, translate)}</span>
          </div>

          {/* {robot && (
            <>
              <div className="flex items-center space-x-2">
                <TrendingUp className="w-4 h-4 text-emerald-500" />
                <span className="">
                  {robot.efficiency}%{" "}
                  {getTranslation("Efficiency", translate)}
                </span>
              </div>
              <div className="flex items-center space-x-2">
                <AlertTriangle className="w-4 h-4 text-amber-500" />
                <span className="">
                  {robot.alerts_active} {getTranslation("Alerts", translate)}
                </span>
              </div>
            </>
          )} */}
        </div>
        <Separator
          orientation="vertical"
          className="hidden sm:flex h-6 bg-slate-700"
        />

        <div className="flex items-center space-x-3">
          <div className="hidden sm:flex">
            <Select
              value={currentLocale}
              onValueChange={(value) => {
                handleLocaleChange(value);
                toast(
                  `Language switched to ${
                    locales.filter((l) => l.code === value)[0].name
                  }`
                );
              }}
            >
              <SelectTrigger className="w-36">
                <LanguagesIcon className="w-4 h-4 mr-2" />
                <SelectValue />
              </SelectTrigger>
              <SelectContent className="">
                {locales.map((item, idx) => {
                  return (
                    <SelectItem
                      key={idx}
                      value={item.code}
                      id={item.code}
                      className="flex items-center gap-3"
                    >
                      {getTranslation(item.name, translate)}
                    </SelectItem>
                  );
                })}
              </SelectContent>
            </Select>
          </div>
          {/* <NotificationSheet /> */}
          <div className="hidden sm:flex">
            <Button
              asChild
              variant="ghost"
              className={navigationMenuTriggerStyle()}
              onClick={() => {
                setTheme(isDark ? "light" : "dark");
              }}
            >
              <Moon />
            </Button>
          </div>

          <div className="flex items-center space-x-2">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Avatar className="cursor-pointer">
                  <AvatarImage
                    src={user?.avatar_url || "https://github.com/shadcn.png"}
                  />
                  <AvatarFallback className="w-8 h-8 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full flex items-center justify-center text-sm font-semibold">
                    {getUserInitials()}
                  </AvatarFallback>
                </Avatar>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-56">
                <DropdownMenuLabel>
                  <div className="flex flex-col space-y-1">
                    <p className="text-sm font-medium leading-none">
                      {user?.full_name || "User"}
                    </p>
                    <p className="text-xs leading-none text-muted-foreground">
                      {user?.email || ""}
                    </p>
                    <p className="text-xs leading-none text-muted-foreground capitalize">
                      {user?.role || "user"}
                    </p>
                  </div>
                </DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem>
                  <User className="mr-2 h-4 w-4" />
                  <span>{translate("profile")}</span>
                </DropdownMenuItem>
                <DropdownMenuItem>
                  <Settings className="mr-2 h-4 w-4" />
                  <span>{translate("settings")}</span>
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem
                  onClick={handleLogout}
                  className="text-red-600"
                >
                  <LogOut className="mr-2 h-4 w-4" />
                  <span>{translate("log_out")}</span>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>
      </div>
    </motion.header>
  );
}
