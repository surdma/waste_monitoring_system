import { Camera } from "lucide-react"; // Assuming lucide-react for icons
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card"; // Adjust based on your UI library
import { Switch } from "@/components/ui/switch"; // Adjust based on your UI library
import { useEffect, useRef, useState } from "react";
import useRobotSystem from "@/hooks/use-robot-system";
import { motion } from "motion/react";

const CameraSection: React.FC<{
  robotSystem: ReturnType<typeof useRobotSystem>;
}> = ({ robotSystem }) => {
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
            <span>Live Camera Feed</span>
          </CardTitle>

          <Switch
            onClick={() => robotSystem.setLiveStream(!robotSystem.liveStream)}
          >
            Live Stream
          </Switch>
        </CardHeader>

        <CardContent className="h-full flex justify-center items-center">
          {robotSystem.liveStream ? (
            <img
              ref={imgRef}
              alt="Live stream frame"
              className="w-fit rounded-lg"
              style={{ width: "320px", height: "240px" }} // Match the stream resolution
            />
          ) : (
            <div className="text-center">
              <Camera className="w-12 h-12 mx-auto mb-2 opacity-50" />
              <p className="text-sm">Camera </p>
              <p className="text-xs text-slate-600">320x240 • 10fps</p>
            </div>
          )}
        </CardContent>
      </Card>
    </motion.div>
  );
};