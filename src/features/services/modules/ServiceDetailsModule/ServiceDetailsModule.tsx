import { type MODULE_TYPE } from '@features/page/constants';
import { type TModuleBase } from '@features/page/types';
import { SectionHeader } from '@features/shared/components/SectionHeader';
import { ServiceGrid } from '@organisms/ServiceGrid';

import { ServiceDetailItem } from './components/ServiceDetailItem';

export type TServiceDetail = {
  slug: string;
  title: string;
  text: string;
};

export type TServiceDetailsModuleData = TModuleBase & {
  type: typeof MODULE_TYPE.SERVICE_DETAILS;
  eyebrow?: string;
  title: string;
  intro?: string;
  services: TServiceDetail[];
};

export const ServiceDetailsModule = ({
  anchorId,
  eyebrow,
  title,
  intro,
  services,
}: TServiceDetailsModuleData) => (
  <ServiceGrid
    id={anchorId}
    variant="primary"
    layout="stack"
    items={services}
    getId={({ item }) => item.slug}
    render={({ item }) => (
      <ServiceDetailItem
        slug={item.slug}
        title={item.title}
        text={item.text}
      />
    )}
  >
    <SectionHeader
      eyebrow={eyebrow}
      title={title}
      intro={intro}
    />
  </ServiceGrid>
);
