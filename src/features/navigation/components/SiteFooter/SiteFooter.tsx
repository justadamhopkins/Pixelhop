import { Container } from '@atoms/Container';
import { type INavListItem, NavList } from '@molecules/NavList';

import { type TFooter, type TNavigationLink } from '../../types';

import { Brand } from './components/Brand';
import { Top } from './components/Top';

export interface ISiteFooter {
  footer: TFooter;
}

const transformFooterLinks = (links: TNavigationLink[]): INavListItem[] =>
  links.map(({ label, href }) => ({ label, href }));

export const SiteFooter = ({ footer }: ISiteFooter) => {
  const { navigation, copyright } = footer;

  return (
    <footer className="bg-retro-ink pt-[clamp(48px,6vw,80px)] pb-retro-xl text-retro-on-ink">
      <Container>
        <SiteFooter.Top>
          <SiteFooter.Brand />
          <div className="flex flex-wrap items-center gap-x-retro-xl gap-y-retro-2xs">
            <NavList
              label={navigation.label}
              variant="onInk"
              size="md"
              items={transformFooterLinks(navigation.links)}
            />
            <p className="type-retro-label-s">
              {/* oxlint-disable-next-line react/purity -- year is stable across renders */}
              <small className="text-[1em]">{`© ${new Date().getFullYear()} ${copyright}`}</small>
            </p>
          </div>
        </SiteFooter.Top>
      </Container>
    </footer>
  );
};

SiteFooter.Top = Top;
SiteFooter.Brand = Brand;
