/**
 * 日英で対になるページの hreflang。相互参照でないと検索エンジンに無視されるため、
 * 両方のページが同じ値を返すようにここで組み立てる。x-default は日本語版。
 */
export function buildLanguageAlternates(jaPath: string, enPath: string) {
  return { ja: jaPath, en: enPath, 'x-default': jaPath } as const;
}
