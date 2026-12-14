import { type TIllustrationName } from '@atoms/Illustration';
import { type MODULE_TYPE } from '@features/page/constants';
import { type TModuleBase } from '@features/page/types';
import { type TAction } from '@features/shared/components/Action';
import { type TServiceDetailVariants } from '@molecules/ServiceDetail';
import { SectionLayout } from '@organisms/SectionLayout';
import { ServiceGrid } from '@organisms/ServiceGrid';
import { VisuallyHidden } from '@utilities/VisuallyHidden';

import { ServiceDetailItem } from './components/ServiceDetailItem';

const serviceInks = [
  'accentGreen',
  'accentBlue',
  'accentPink',
  'accentYellow',
] as const satisfies NonNullable<TServiceDetailVariants['variant']>[];

export type TServiceDetail = {
  slug: string;
  title: string;
  text: string;
  art: 'WEBSITE_DESIGN' | 'WEBSITE_DEVELOPMENT' | 'BRANDING' | 'CARE';
  action: TAction;
};

const artIllustrationMap = {
  WEBSITE_DESIGN: 'website-design',
  WEBSITE_DEVELOPMENT: 'website-development',
  BRANDING: 'branding',
  CARE: 'care',
} satisfies Record<TServiceDetail['art'], TIllustrationName>;

export type TServiceDetailsModuleData = TModuleBase & {
  type: typeof MODULE_TYPE.SERVICE_DETAILS;
  title: string;
  services: TServiceDetail[];
};

export const ServiceDetailsModule = ({
  anchorId,
  title,
  services,
}: TServiceDetailsModuleData) => (
  <ServiceGrid
    id={anchorId}
    variant="primary"
    layout="stack"
    items={services}
    getId={({ item }) => item.slug}
    render={({ item, index }) => (
      <ServiceDetailItem
        slug={item.slug}
        title={item.title}
        text={item.text}
        art={artIllustrationMap[item.art]}
        action={item.action}
        variant={serviceInks[index % serviceInks.length]}
        layout={index % 2 === 0 ? 'artEnd' : 'artStart'}
      />
    )}
  >
    <VisuallyHidden>
      <SectionLayout.Title>{title}</SectionLayout.Title>
    </VisuallyHidden>
  </ServiceGrid>
);
