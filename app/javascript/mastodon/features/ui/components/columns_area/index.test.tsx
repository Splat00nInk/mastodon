import { render, screen } from '@/testing/rendering';

import { ColumnsArea } from '.';

vi.mock('@/mastodon/features/ui/hooks/useBreakpoint', () => ({
  useBreakpoint: () => false,
}));

vi.mock('@/mastodon/components/search', () => ({
  Search: ({ context }: { context?: string }) => (
    <input aria-label={`Search ${context ?? 'column'}`} />
  ),
}));

vi.mock('@/mastodon/features/compose/components/bird_ui_composer', () => ({
  BirdUiComposer: () => null,
}));

vi.mock('@/mastodon/features/compose/trigger', () => ({
  ComposeButton: () => null,
}));

vi.mock('mastodon/features/custom_homepage/components/footer', () => ({
  Footer: () => null,
}));

vi.mock('@/mastodon/features/navigation_panel', () => ({
  NavigationPanel: () => null,
}));

vi.mock('@/mastodon/features/navigation_panel/mobile_nav', () => ({
  MobileNavigation: () => null,
}));

vi.mock('@/mastodon/features/navigation_panel/components/trends', () => ({
  Trends: () => <div>Bird UI trends</div>,
}));

vi.mock('@/mastodon/features/navigation_panel/footer_links', () => ({
  FooterLinks: () => null,
}));

vi.mock('./multi_column_content', () => ({
  MultiColumnContent: ({ children }: { children: React.ReactNode }) => (
    <div>{children}</div>
  ),
}));

describe('ColumnsArea sidebars', () => {
  afterEach(() => {
    document.documentElement.style.removeProperty('--bird-ui-redesign');
  });

  it('shows search and trends in the Bird UI sidebar', () => {
    document.documentElement.style.setProperty('--bird-ui-redesign', '1');

    render(
      <ColumnsArea singleColumn>
        <div>Timeline</div>
      </ColumnsArea>,
    );

    expect(screen.getByText('Timeline')).toBeTruthy();
    expect(screen.getByText('Bird UI trends')).toBeTruthy();
    expect(
      screen.getAllByRole('textbox', { name: 'Search sidebar' }),
    ).toHaveLength(1);
  });

  it('keeps the Bird UI sidebar out of other themes', () => {
    render(
      <ColumnsArea singleColumn>
        <div>Timeline</div>
      </ColumnsArea>,
    );

    expect(
      screen.queryByRole('textbox', { name: 'Search sidebar' }),
    ).toBeNull();
    expect(screen.queryByText('Bird UI trends')).toBeNull();
  });

  it('keeps sidebars out of the minimal shell', () => {
    document.documentElement.style.setProperty('--bird-ui-redesign', '1');

    render(
      <ColumnsArea singleColumn minimalShell>
        <div>Public page</div>
      </ColumnsArea>,
    );

    expect(screen.getByText('Public page')).toBeTruthy();
    expect(screen.queryByRole('textbox')).toBeNull();
    expect(screen.queryByText('Bird UI trends')).toBeNull();
  });
});
