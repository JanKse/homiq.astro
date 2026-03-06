import { ui, defaultLang, routes, type Locale, type TranslationKey } from './ui';

export function getLocale(astroLocale: string | undefined): Locale {
  if (astroLocale && astroLocale in ui) return astroLocale as Locale;
  return defaultLang;
}

export function useTranslations(lang: Locale) {
  return function t(key: TranslationKey): string {
    return ui[lang]?.[key] ?? ui[defaultLang][key];
  };
}

export function getLocalizedPath(page: string, locale: Locale): string {
  const slug = routes[page]?.[locale] ?? '';
  const prefix = locale === defaultLang ? '' : `/${locale}`;
  return slug ? `${prefix}/${slug}` : prefix || '/';
}

export function getNavLinks(locale: Locale) {
  const t = useTranslations(locale);
  return [
    { label: t('nav.home'), href: getLocalizedPath('home', locale) },
    { label: t('nav.services'), href: getLocalizedPath('services', locale) },
    { label: t('nav.projects'), href: getLocalizedPath('projects', locale) },
    { label: t('nav.about'), href: getLocalizedPath('about', locale) },
    // { label: t('nav.blog'), href: getLocalizedPath('blog', locale) },
    { label: t('nav.calculator'), href: getLocalizedPath('calculator', locale) },
    { label: t('nav.faq'), href: getLocalizedPath('faq', locale) },
    { label: t('nav.contact'), href: getLocalizedPath('contact', locale) },
  ];
}

/** Get equivalent paths in all locales for the current page (for language switcher) */
export function getAlternateLinks(pageName: string) {
  return (['cs', 'sk', 'en'] as Locale[]).map((locale) => ({
    locale,
    href: getLocalizedPath(pageName, locale),
  }));
}

export function getOgLocale(locale: Locale): string {
  const map: Record<Locale, string> = {
    cs: 'cs_CZ',
    sk: 'sk_SK',
    en: 'en_US',
  };
  return map[locale];
}

export function getDateLocale(locale: Locale): string {
  const map: Record<Locale, string> = {
    cs: 'cs-CZ',
    sk: 'sk-SK',
    en: 'en-US',
  };
  return map[locale];
}
