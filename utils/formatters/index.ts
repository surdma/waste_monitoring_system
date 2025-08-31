// Formatting utility functions

export const formatTime = (date: string | Date): string => {
  const d = typeof date === "string" ? new Date(date) : date;
  return d.toLocaleTimeString("en-US", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
  });
};
export const formatDateTime = (date: string | Date): string => {
  const d = typeof date === "string" ? new Date(date) : date;
  return d.toLocaleString("en-US", {
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
  });
};

export const formatFullDateTime = (date: string | Date): string => {
  const d = typeof date === "string" ? new Date(date) : date;
  return d.toLocaleString("en-US", {
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
  });
};

export const getBatteryColor = (level: number): string => {
  if (level > 60) return "from-emerald-500 to-green-400";
  if (level > 30) return "from-amber-500 to-yellow-400";
  return "from-red-500 to-rose-400";
};

const normalizeTranslationKey = (value: string): string => {
  return value.toLowerCase().replace(/[^a-z0-9]+/g, "_");
};
export const getTranslation = (
  value: unknown,
  translate: (key: string) => string
): string => {
  const inputValue = String(value ?? "").trim();
  if (!inputValue) {
    console.warn("Invalid or empty input value passed to getTranslation");
    return "";
  }

  if(inputValue.includes("%")) return inputValue;
  
  const key = normalizeTranslationKey(inputValue);
  
  const translated = translate(key);
  if (!translated || translated.startsWith("Dashboard.")) {
    // console.warn(
    //   `Translation missing or invalid for key: ${key}, input: ${inputValue}`
    // );
    return inputValue;
  }

  return translated;
};
