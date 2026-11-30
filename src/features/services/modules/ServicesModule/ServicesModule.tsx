import { Icon } from '@atoms/Icon';
import { TextLink } from '@atoms/TextLink';
import { type MODULE_TYPE } from '@features/page/constants';
import { type TModuleBase } from '@features/page/types';
import { type TAction } from '@features/shared/components/Action';
import { SectionHeader } from '@features/shared/components/SectionHeader';
import { type TServiceCardVariants } from '@molecules/ServiceCard';
import { ServiceGrid } from '@organisms/ServiceGrid';
import Link from 'next/link';

import { ServiceItem } from './components/ServiceItem';

// Each card takes the next print ink in turn, like a run of test sheets.
const serviceInks = [
  'accentYellow',
  'accentPink',
  'accentBlue',
  'accentGreen',
] as const satisfies NonNullable<TServiceCardVariants['variant']>[];

export type TService = {
  title: string;
  text: string;
  href: string;
};

export type TServicesModuleData = TModuleBase & {
  type: typeof MODULE_TYPE.SERVICES;
  eyebrow: string;
  title: string;
  action: TAction;
  services: TService[];
};

export const ServicesModule = ({
  anchorId,
  eyebrow,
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
      />
    )}
  >
    <SectionHeader
      eyebrow={eyebrow}
      title={title}
    >
      <TextLink
        as={Link}
        href={action.href}
      >
        {action.label}
        <Icon
          name="arrow-right"
          size="sm"
        />
      </TextLink>
    </SectionHeader>
  </ServiceGrid>
);
