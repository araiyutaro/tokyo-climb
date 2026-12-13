import type { ReactNode } from 'react';

/**
 * ルートレイアウトの <html> は lang="ja" 固定なので、英語ページの本文を lang="en" で包み、
 * 読み上げソフトと翻訳機能が正しい言語として扱えるようにする。
 * LIMITATION: <html> 自体の lang は ja のまま（切り替えるにはルートレイアウトの分割が必要）。
 */
export default function EnLayout({ children }: { children: ReactNode }) {
  return <div lang="en">{children}</div>;
}
