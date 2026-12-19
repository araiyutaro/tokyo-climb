import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import EnGymPage from '../page';

describe('英語のジムページ', () => {
  it('初回来店ガイドを公式で確かめた料金から出し、出典の無い相場を書かない', async () => {
    const { container } = render(await EnGymPage({ params: Promise.resolve({ id: 'bpump-ogikubo' }) }));
    const guide = container.querySelector('[data-en-first-visit]');
    expect(guide?.textContent).toContain('¥2,200');
    expect(container.textContent).not.toContain('typically ¥1,000');
    expect(container.textContent).not.toContain('Thin socks are required');
  });
});
