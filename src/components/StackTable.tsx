import type { ReactNode } from 'react';

export interface StackTableRow {
  key: string;
  head: ReactNode;
  cells: readonly ReactNode[];
}

/**
 * スマホ幅では 1 行を 1 つのまとまりにして、項目名と値を並べる表（横にスクロールしなくても全列を読める）。
 * 広い画面では普通の表になる。display を変えると表の役割が読み上げに伝わらなくなるブラウザがあるので、role を明示する。
 */
export function StackTable({
  columns,
  rows,
  wideClass,
}: {
  columns: readonly string[];
  rows: readonly StackTableRow[];
  /** 広い画面での横幅の下限。例: sm:min-w-[36rem] */
  wideClass: string;
}) {
  return (
    <div className="overflow-x-auto rounded-2xl border border-slate-200/80 bg-white dark:border-slate-800 dark:bg-slate-900">
      <table role="table" className={`block w-full text-left text-xs sm:table ${wideClass}`}>
        <thead
          role="rowgroup"
          className="hidden bg-slate-50 text-slate-500 dark:bg-slate-800/60 dark:text-slate-400 sm:table-header-group"
        >
          <tr role="row">
            {columns.map((column) => (
              <th key={column} role="columnheader" scope="col" className="px-3 py-2 font-bold">
                {column}
              </th>
            ))}
          </tr>
        </thead>
        <tbody
          role="rowgroup"
          className="block divide-y divide-slate-100 text-slate-800 dark:divide-slate-800 dark:text-slate-200 sm:table-row-group"
        >
          {rows.map(({ key, head, cells }) => (
            <tr key={key} role="row" className="flex flex-wrap gap-x-4 gap-y-1 px-3 py-2.5 sm:table-row sm:p-0">
              <th role="rowheader" scope="row" className="w-full font-normal sm:w-auto sm:px-3 sm:py-2.5">
                {head}
              </th>
              {cells.map((cell, i) => (
                <td key={columns[i + 1]} role="cell" className="sm:whitespace-nowrap sm:px-3 sm:py-2.5">
                  <span className="mr-1.5 text-[11px] text-slate-500 dark:text-slate-400 sm:hidden">{columns[i + 1]}</span>
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
