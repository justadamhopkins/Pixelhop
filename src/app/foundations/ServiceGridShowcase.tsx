'use client';

import { Icon } from '@atoms/Icon';
import { TextLink } from '@atoms/TextLink';
import { ServiceCard } from '@molecules/ServiceCard';
import { ServiceGrid } from '@organisms/ServiceGrid';
import Link from 'next/link';

const SERVICES = [
  {
    number: '01',
    tag: 'Design',
    title: 'Website design',
    text: 'A custom design shaped around your business.',
  },
  {
    number: '02',
    tag: 'Build',
    title: 'Website development',
    text: 'Fast, accessible sites built with modern tools.',
  },
  {
    number: '03',
    tag: 'Brand',
    title: 'Branding and rebrands',
    text: 'A logo and look that people remember.',
  },
  {
    number: '04',
    tag: 'Support',
    title: 'Care and updates',
    text: 'Ongoing help once the site is live.',
  },
];

const renderService = ({ item }: { item: (typeof SERVICES)[number] }) => (
  <ServiceCard
    as={Link}
    href="/"
  >
    <ServiceCard.Header>
      <ServiceCard.Tag
        variant="accentGreen"
        case="sentence"
      >
        {item.tag}
      </ServiceCard.Tag>
      <ServiceCard.Number>{item.number}</ServiceCard.Number>
    </ServiceCard.Header>
    <ServiceCard.Title>{item.title}</ServiceCard.Title>
    <ServiceCard.Text>{item.text}</ServiceCard.Text>
    <ServiceCard.Cta>Learn more</ServiceCard.Cta>
  </ServiceCard>
);

export const ServiceGridShowcase = () => (
  <>
    <ServiceGrid
      eyebrow="02 Services"
      title="What we do"
      action={
        <TextLink
          as={Link}
          href="/"
        >
          See all services
          <Icon
            name="arrow-right"
            size="sm"
          />
        </TextLink>
      }
      items={SERVICES}
      getId={({ item }) => item.number}
      render={renderService}
    />
    <ServiceGrid
      title="A grid with three items"
      items={SERVICES.slice(0, 3)}
      getId={({ item }) => item.number}
      render={renderService}
    />
  </>
);
