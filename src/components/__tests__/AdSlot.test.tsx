import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { AdSlot } from '../AdSlot';

const CLIENT = 'ca-pub-6854244012194574';
const SLOT = '4829175360';

describe('AdSlot component', () => {
  it('renders nothing when client or slot is missing or invalid', () => {
    const { container: c1 } = render(<AdSlot variant="infeed" client="" slot="1234567890" />);
    expect(c1.firstChild).toBeNull();

    const { container: c2 } = render(
      <AdSlot variant="detail" client="ca-pub-1234567890123456" slot="" />,
    );
    expect(c2.firstChild).toBeNull();
  });

  it('renders a CLS-safe container with PR label and adsbygoogle ins tag when configured', () => {
    const { container } = render(
      <AdSlot
        variant="infeed"
        client="ca-pub-1234567890123456"
        slot="9876543210"
      />,
    );

    expect(screen.getByText('PR / 広告')).toBeTruthy();
    const ins = container.querySelector('ins.adsbygoogle');
    expect(ins).not.toBeNull();
    expect(ins?.getAttribute('data-ad-client')).toBe('ca-pub-1234567890123456');
    expect(ins?.getAttribute('data-ad-slot')).toBe('9876543210');
  });

  it('レイアウトキーの無いインフィード枠は、レスポンシブのディスプレイ広告として出す', () => {
    const { container } = render(<AdSlot variant="infeed" client={CLIENT} slot={SLOT} layoutKey={null} />);
    const ins = container.querySelector('ins.adsbygoogle')!;
    expect(ins.getAttribute('data-ad-format')).toBe('auto');
    expect(ins.hasAttribute('data-ad-layout-key')).toBe(false);
    expect(ins.getAttribute('data-full-width-responsive')).toBe('true');
  });

  it('レイアウトキーがあるインフィード枠は fluid とレイアウトキーを出す', () => {
    const { container } = render(
      <AdSlot variant="infeed" client={CLIENT} slot={SLOT} layoutKey="-fb+5w+4e-db+86" />,
    );
    const ins = container.querySelector('ins.adsbygoogle')!;
    expect(ins.getAttribute('data-ad-format')).toBe('fluid');
    expect(ins.getAttribute('data-ad-layout-key')).toBe('-fb+5w+4e-db+86');
    expect(ins.hasAttribute('data-full-width-responsive')).toBe(false);
  });

  it('詳細枠はレイアウトキーを渡しても auto のまま', () => {
    const { container } = render(
      <AdSlot variant="detail" client={CLIENT} slot={SLOT} layoutKey="-fb+5w+4e-db+86" />,
    );
    const ins = container.querySelector('ins.adsbygoogle')!;
    expect(ins.getAttribute('data-ad-format')).toBe('auto');
    expect(ins.hasAttribute('data-ad-layout-key')).toBe(false);
  });

  it.each(['1234567890', '0987654321', 'abc', '', '  '])('スロット ID「%s」では何も出さない', (slot) => {
    const { container } = render(<AdSlot variant="detail" client={CLIENT} slot={slot} />);
    expect(container.firstChild).toBeNull();
  });

  it('クライアント ID が不正なら何も出さない', () => {
    const { container } = render(<AdSlot variant="detail" client="ca-pub-XXXX" slot={SLOT} />);
    expect(container.firstChild).toBeNull();
  });

  // 前後ナビやリンクの直下に広告が貼り付くと誤クリックを招くため、上に余白を取る
  it('広告枠の上に余白を取る', () => {
    const { container } = render(<AdSlot variant="detail" client={CLIENT} slot={SLOT} />);
    expect(container.querySelector('aside')!.className).toContain('mt-10');
  });
});
