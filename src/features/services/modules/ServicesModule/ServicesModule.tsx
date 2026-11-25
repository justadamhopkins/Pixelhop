import { Icon } from '@atoms/Icon';
import { TextLink } from '@atoms/TextLink';
import { type MODULE_TYPE } from '@features/page/constants';
import { type IModuleBase } from '@features/page/types';
import { type IActionData } from '@features/shared/components/Action';
import { SectionHeader } from '@features/shared/components/SectionHeader';
import { ServiceGrid } from '@organisms/ServiceGrid';
import Link from 'next/link';

import { ServiceItem } from './components/ServiceItem';

export interface IServicesModuleData extends IModuleBase {
  type: typeof MODULE_TYPE.SERVICES;
  eyebrow: string;
  title: string;
  action: IActionData;
  services: {
    number: string;
    tag: string;
    title: string;
    text: string;
    href: string;
    ctaLabel: string;
  }[];
}

export const ServicesModule = ({
  anchorId,
  eyebrow,
  title,
  action,
  services,
}: IServicesModuleData) => (
  <ServiceGrid
    id={anchorId}
    items={services}
    getId={({ item }) => item.number}
    render={({ item }) => (
      <ServiceItem
        number={item.number}
        tag={item.tag}
        title={item.title}
        text={item.text}
        href={item.href}
        ctaLabel={item.ctaLabel}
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
