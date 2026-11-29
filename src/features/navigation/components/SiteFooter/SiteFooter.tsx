import { Container } from '@atoms/Container';
import { SiteLogo } from '@atoms/SiteLogo';
import { TextLink } from '@atoms/TextLink';
import { type ILinkGroupItem, LinkGroup } from '@molecules/LinkGroup';

import { type TFooter, type TNavigationLink } from '../../types';

import { Bottom } from './components/Bottom';
import { Brand } from './components/Brand';
import { Links } from './components/Links';
import { Top } from './components/Top';

export interface ISiteFooter {
  footer: TFooter;
}

const transformFooterLinks = (links: TNavigationLink[]): ILinkGroupItem[] =>
  links.map(({ label, href }) => ({ label, href }));

export const SiteFooter = ({ footer }: ISiteFooter) => {
  const { tagline, navigation, copyright, backToTop } = footer;

  return (
    <footer className="border-t-4 border-ink bg-surface text-ink">
      <Container>
        <div className="flex flex-col gap-space-xl pt-space-xl pb-space-m">
          <SiteFooter.Top>
            <SiteFooter.Brand>
              <SiteLogo
                label="Pixelhop home"
                layout="full"
              />
              <p className="type-body">{tagline}</p>
            </SiteFooter.Brand>
            <SiteFooter.Links>
              <LinkGroup
                as="nav"
                aria-label={navigation.label}
                label={navigation.title}
                items={transformFooterLinks(navigation.links)}
              />
            </SiteFooter.Links>
          </SiteFooter.Top>
          <SiteFooter.Bottom>
            <span>{`© ${new Date().getFullYear()} ${copyright}`}</span>
            <TextLink href="#top">{backToTop}</TextLink>
          </SiteFooter.Bottom>
        </div>
      </Container>
    </footer>
  );
};

SiteFooter.Top = Top;
SiteFooter.Brand = Brand;
SiteFooter.Links = Links;
SiteFooter.Bottom = Bottom;
