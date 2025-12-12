export const languages = ['he', 'en'];

export function getMessages(locale) {
  return import(`../../public/locales/${locale}/common.json`).then(
    (mod) => mod.default
  );
}
