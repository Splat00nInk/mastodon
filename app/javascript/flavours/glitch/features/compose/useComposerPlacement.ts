import { useRouteMatch } from 'react-router';

import { useAppSelector } from '@/flavours/glitch/store';
import { isBirdUiEnabled } from '@/flavours/glitch/utils/bird_ui';
import { includeMultiColumnPaths } from '@/flavours/glitch/utils/react_router';

import { useBreakpoint } from '../ui/hooks/useBreakpoint';
import { useColumnsContext } from '../ui/util/columns_context';

const COMPOSE_ROUTES = includeMultiColumnPaths(['/publish', '/statuses/new']);

export type ComposerPlacement = 'sidebar' | 'top' | 'popup' | 'standalone';

// All mounts use the same decision, so a draft has only one active textarea.
export function useComposerPlacement(): ComposerPlacement {
  const setting = useAppSelector((state): unknown =>
    state.meta.get('composer_position', 'sidebar'),
  );
  const isMobile = useBreakpoint('openable');
  const isNarrow = useBreakpoint('sidebar');
  const { multiColumn } = useColumnsContext();
  const isStandalone = !!useRouteMatch({
    path: COMPOSE_ROUTES,
    exact: true,
  });

  if (!isBirdUiEnabled()) return 'popup';
  if (isStandalone) return 'standalone';
  if (isMobile || multiColumn) return 'popup';
  if (setting === 'popup') return 'popup';
  if (setting !== 'top' && !isNarrow) return 'sidebar';
  return 'top';
}
