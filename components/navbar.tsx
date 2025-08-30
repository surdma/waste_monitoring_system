"use client";

import * as React from "react";
import {
  AlertTriangle,
  Bot,
  LanguagesIcon,
  Moon,
  TrendingUp,
} from "lucide-react";

import { navigationMenuTriggerStyle } from "@/components/ui/navigation-menu";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { useTheme } from "next-themes";
import { useLocale } from "next-intl";
import { usePathname, useRouter } from "@/i18n/navigation";
import { NotificationSheet } from "./notification-sheet";
import { toast } from "sonner";

import { Separator } from "@radix-ui/react-separator";
import { motion } from "motion/react";
import { SidebarTrigger } from "./ui/sidebar";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useSettingStore } from "@/stores/useSettingStore";
import { useIsMobile } from "@/hooks/use-mobile";
import { useRobotStore } from "@/stores/useRobotStore";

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

  const router = useRouter();
  const pathname = usePathname();
  const [isPending, startTransition] = React.useTransition();
  const { isMobileMenuOpen, setMobileMenu } = useSettingStore();

  const isMobile = useIsMobile();

  const currentLocale = useLocale();

  const handleLocaleChange = (newLocale: string) => {
    
    if (currentLocale === newLocale) return;
    startTransition(() => {
      router.push(pathname, { locale: newLocale });
    });
  };

  return (
    <motion.header
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className="fixed top-0 h-16 backdrop-blur-xl border-b flex items-center justify-between px-6 w-full z-50 sm:pr-[18rem]"
    >
      <div className="flex items-center space-x-4">
        <SidebarTrigger size={"icon"} />
        <div className="flex items-center space-x-3">
          <div className="hidden sm:flex w-8 h-8 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-lg items-center justify-center">
            <Bot className="w-5 h-5 text-white" />
          </div>
          <div>
            <h1 className="text-lg font-semibold">HWAMS</h1>
            <p className="text-xs text-slate-400">
              Autonomous Waste Activities Monitoring System
            </p>
          </div>
        </div>
      </div>

      <div className="flex items-center space-x-4">
        {/* Global Stats */}
        <div className="hidden sm:flex items-center space-x-6 text-sm">
          <div className="flex items-center space-x-2">
            <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
            <span className="">Active</span>
          </div>

          {robot && (
            <>
              <div className="flex items-center space-x-2">
                <TrendingUp className="w-4 h-4 text-emerald-500" />
                <span className="">
                  {robot.efficiency.toFixed(2)}% Efficiency
                </span>
              </div>
              <div className="flex items-center space-x-2">
                <AlertTriangle className="w-4 h-4 text-amber-500" />
                <span className="">{robot.alertsActive} Alerts</span>
              </div>
            </>
          )}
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
                      {item.name}
                    </SelectItem>
                  );
                })}
              </SelectContent>
            </Select>
          </div>
          <NotificationSheet />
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
            <Avatar
              className={`rounded-full  ${isMobile && "cursor-pointer"}`}
              onClick={() => {
                if (isMobile) {
                  setMobileMenu(!isMobileMenuOpen);
                }
              }}
            >
              <AvatarImage src="https://github.com/shadcn.png" className="r" />
              <AvatarFallback className="w-8 h-8 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full flex items-center justify-center text-sm font-semibold">
                CN
              </AvatarFallback>
            </Avatar>
          </div>
        </div>
      </div>
    </motion.header>
  );
}
