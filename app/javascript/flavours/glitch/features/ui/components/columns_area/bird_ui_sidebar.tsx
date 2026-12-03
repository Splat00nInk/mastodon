import { Search } from '@/flavours/glitch/components/search';
import { BirdUiComposer } from '@/flavours/glitch/features/compose/components/bird_ui_composer';
import { Trends } from '@/flavours/glitch/features/navigation_panel/components/trends';
import { FooterLinks } from '@/flavours/glitch/features/navigation_panel/footer_links';

import classes from './styles.module.scss';

export const BirdUiSidebar: React.FC = () => (
  <div className={classes.birdUiSidebar}>
    <Search singleColumn context='sidebar' />
    <BirdUiComposer placement='sidebar' />
    <Trends />
    <footer className={classes.birdUiSidebarFooter}>
      <FooterLinks />
    </footer>
  </div>
);
