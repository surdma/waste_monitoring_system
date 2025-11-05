"use client";

import { Card, CardAction, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import WasteImage from "@/app/assets/waste.jpg";
import { AuthSection } from "@/components/auth";
import { useTranslations } from 'next-intl';
import { Eye, Headset } from "lucide-react";



export default function Home() {
  const t = useTranslations('Home');


  return (
    <section className="relative flex max-w-full min-h-screen overflow-hidden no-scrollbar">
      <Image src={WasteImage} loading="lazy" alt="bg-image" className="absolute w-full hidden md:flex" />

      <div className="flex flex-col sm:flex-row w-full h-full sm:absolute">
        <div className="flex overflow-hidden max-h-screen z-10 w-full h-full justify-center items-center mt-12 sm:mt-0">
          <AuthSection />
        </div>
        <div className="flex w-full sm:h-screen relative justify-center items-center ">
          {/* <Image src={WasteImage} alt="bg-image" className="absolute w-full" /> */}

          <div
            className="absolute w-0 h-0 
            border-l-[100vw] border-l-transparent 
            border-b-[100vh] border-b-[#0d141ca8]"
          ></div>

          <Card className="z-10 h-fit w-fit bg-[#0d1c13cb] text-white border-0 p-8 mt-8 sm:mt-0 sm:m-8 font-FoundersGrotesk rounded-none sm:rounded-2xl">
            <CardContent className="flex flex-col gap-2.5 p-2.5 leading-tight tracking-tight">
              <h2 className="text-[clamp(3rem,10vw,7rem)] font-bold  ">
                {t("intro_title_1")}
              </h2>
              <p className="text-xl font-medium font-roboto">
                {t("intro_subtitle_1")}
              </p>
            </CardContent>
            <CardAction className="font-semibold font-roboto flex space-x-3">
              <Button variant={"ghost"} className="border border-white hover:bg-black text-[1rem] px-12 py-6">
                <Eye />
                <span>{t("enter_guest_mode")}</span>
              </Button>
               <Button variant={"default"}  className=" text-[1rem] px-12 py-6">
                <Headset />
                <span>{t("contact_support")}</span>
              </Button>
            </CardAction>
          </Card>
        </div>
      </div>
    </section>
  );
}
