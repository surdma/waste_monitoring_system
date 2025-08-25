import {defineRouting} from 'next-intl/routing';
 
export const routing = defineRouting({
  // A list of all locales that are supported
  locales: ["en", "ha", "yo", "ig", "pi", "es"],
  // Used when no locale matches
  defaultLocale: 'en'
});