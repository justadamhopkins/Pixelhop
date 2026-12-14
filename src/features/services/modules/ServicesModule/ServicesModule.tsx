import { type TIllustrationName } from '@atoms/Illustration';
import { type MODULE_TYPE } from '@features/page/constants';
import { type TModuleBase } from '@features/page/types';
import { Action, type TAction } from '@features/shared/components/Action';
import { SectionHeader } from '@features/shared/components/SectionHeader';
import { type TServiceCardVariants } from '@molecules/ServiceCard';
import { ServiceGrid } from '@organisms/ServiceGrid';

import { ServiceItem } from './components/ServiceItem';

const serviceInks = [
  'accentGreen',
  'accentBlue',
  'accentPink',
  'accentYellow',
] as const satisfies NonNullable<TServiceCardVariants['variant']>[];

export type TService = {
  title: string;
  text: string;
  href: string;
  art?: 'WEBSITE_DESIGN';
};

const artIllustrationMap = {
  WEBSITE_DESIGN: 'website-design',
} satisfies Record<NonNullable<TService['art']>, TIllustrationName>;

export type TServicesModuleData = TModuleBase & {
  type: typeof MODULE_TYPE.SERVICES;
  title: string;
  action: TAction;
  services: TService[];
};

export const ServicesModule = ({
  anchorId,
  title,
  action,
  services,
}: TServicesModuleData) => (
  <ServiceGrid
    id={anchorId}
    items={services}
    getId={({ item }) => item.title}
    render={({ item, index }) => (
      <ServiceItem
        variant={serviceInks[index % serviceInks.length]}
        title={item.title}
        text={item.text}
        href={item.href}
        art={item.art && artIllustrationMap[item.art]}
      />
    )}
  >
    <SectionHeader title={title}>
      <Action
        action={action}
        variant="secondary"
        size="sm"
        icon="arrow-up-right"
      />
    </SectionHeader>
  </ServiceGrid>
);
