type Messages = Record<string, string>;
type CatalogLoader = () => Promise<{ default: Messages }>;

export async function loadLocaleMessages(
  locale: string,
  ...catalogs: CatalogLoader[]
): Promise<Messages> {
  // Apply local supplements first so translations from Mastodon and glitch-soc win.
  if (locale === 'ko') catalogs.unshift(() => import('./supplemental/ko.json'));

  const loaded = await Promise.all(catalogs.map((load) => load()));
  return loaded.reduce<Messages>(
    (messages, catalog) => Object.assign(messages, catalog.default),
    {},
  );
}
