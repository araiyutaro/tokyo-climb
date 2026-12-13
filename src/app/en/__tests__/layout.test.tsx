import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import EnLayout from '@/app/en/layout';

describe('/en のレイアウト', () => {
  it('英語ページの本文を lang="en" で包む（ルートの html は lang="ja" のため）', () => {
    const { container } = render(
      <EnLayout>
        <p>Hello</p>
      </EnLayout>,
    );
    const wrapper = container.firstElementChild!;
    expect(wrapper.getAttribute('lang')).toBe('en');
    expect(wrapper.textContent).toBe('Hello');
  });
});
