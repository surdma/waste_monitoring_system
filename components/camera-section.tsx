import { Camera } from "lucide-react";
import { Suspense } from "react";

import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Switch } from "@/components/ui/switch";
import { useContext, useEffect, useRef, useState } from "react";
import { motion } from "motion/react";
import { RobotSystemContext } from "@/contexts/RobotSystemContext";
import Image from "next/image";
import Loading from "./loading";
import { useTranslations } from "next-intl";

const CameraSection = () => {
  const robotContext = useContext(RobotSystemContext);
    const translate = useTranslations("Dashboard");


  const imgRef = useRef<HTMLImageElement>(null);
  const [prevUrl, setPrevUrl] = useState<string | null>(null);

  useEffect(() => {
    const handleNewFrame = (event: Event) => {
      const customEvent = event as CustomEvent<{ url: string }>;
      const newUrl = customEvent.detail.url;

      if (imgRef.current) {
        imgRef.current.src = newUrl;
      }

      // Revoke the previous URL to free memory
      if (prevUrl) {
        URL.revokeObjectURL(prevUrl);
      }
      setPrevUrl(newUrl);
    };

    window.addEventListener("newFrame", handleNewFrame);

    return () => {
      window.removeEventListener("newFrame", handleNewFrame);
      if (prevUrl) {
        URL.revokeObjectURL(prevUrl);
      }
    };
  }, [prevUrl]);

  return (
    <Suspense fallback={<Loading />}>
      <motion.div
        key="camera"
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.95 }}
        className="h-full"
      >
        <Card className="h-full  dark:border-slate-700/50 backdrop-blur-sm">
          <CardHeader className="flex justify-between items-center">
            <CardTitle className="flex items-center space-x-2">
              <Camera className="w-5 h-5" />
              <span>{translate("live_camera_feed")}</span>
            </CardTitle>

            <Switch
              onClick={() =>
                robotContext?.setLiveStream(!robotContext.liveStream)
              }
            >
              {translate("live_stream")}
            </Switch>
          </CardHeader>

          <CardContent className="h-full flex justify-center items-center">
            {robotContext?.liveStream ? (
              <Image
                src={""}
                ref={imgRef}
                alt="Live stream frame"
                className="w-fit rounded-lg"
                style={{ width: "320px", height: "240px" }}
              />
            ) : (
              <div className="text-center">
                <Camera className="w-12 h-12 mx-auto mb-2 opacity-50" />
                <p className="text-sm">{translate("camera")} </p>
                <p className="text-xs text-slate-600">320x240 • 10fps</p>
              </div>
            )}
          </CardContent>
        </Card>
      </motion.div>
    </Suspense>
  );
};

export default CameraSection;
