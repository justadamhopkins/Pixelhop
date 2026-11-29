import { Container } from '@atoms/Container';
import { SiteLogo } from '@atoms/SiteLogo';
import { TextLink } from '@atoms/TextLink';
import { type ILinkGroupItem, LinkGroup } from '@molecules/LinkGroup';

import { type TFooter, type TNavigationLink } from '../../types';

import { Bottom } from './components/Bottom';
import { Brand } from './components/Brand';
import { Top } from './components/Top';

export interface ISiteFooter {
  footer: TFooter;
}

const transformFooterLinks = (links: TNavigationLink[]): ILinkGroupItem[] =>
  links.map(({ label, href }) => ({ label, href }));

export const SiteFooter = ({ footer }: ISiteFooter) => {
  const { tagline, navigation, copyright, backToTop } = footer;

  return (
    <footer className="border-t-4 border-ink bg-surface pt-space-xl pb-space-m text-ink">
      <Container>
        <div className="flex flex-col gap-space-xl">
          <SiteFooter.Top>
            <SiteFooter.Brand>
              <SiteLogo
                label="Pixelhop home"
                layout="full"
              />
              <p className="type-body">{tagline}</p>
            </SiteFooter.Brand>
            <LinkGroup
              as="nav"
              aria-label={navigation.label}
              label={navigation.title}
              items={transformFooterLinks(navigation.links)}
            />
          </SiteFooter.Top>
          <SiteFooter.Bottom>
            <p>
              <small className="text-[1em]">{`© ${new Date().getFullYear()} ${copyright}`}</small>
            </p>
            <TextLink href="#top">{backToTop}</TextLink>
          </SiteFooter.Bottom>
        </div>
      </Container>
    </footer>
  );
};

SiteFooter.Top = Top;
SiteFooter.Brand = Brand;
SiteFooter.Bottom = Bottom;
