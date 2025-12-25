import {defineRouting} from 'next-intl/routing';
 
export const routing = defineRouting({
  // locales: ['pt-BR', 'en'],
  locales: ['pt-BR'],
  defaultLocale: 'pt-BR',
  localePrefix: 'as-needed'
});