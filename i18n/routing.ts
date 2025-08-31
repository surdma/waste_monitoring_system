import {defineRouting} from 'next-intl/routing';
 
export const routing = defineRouting({
  locales: ["en", "ha", "yo", "ig", "pi", "es"],
  defaultLocale: 'en',
  localePrefix:"always",
});