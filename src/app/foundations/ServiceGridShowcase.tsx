'use client';

import { Icon } from '@atoms/Icon';
import { TextLink } from '@atoms/TextLink';
import { ServiceCard } from '@molecules/ServiceCard';
import { ServiceDetail } from '@molecules/ServiceDetail';
import { SectionLayout } from '@organisms/SectionLayout';
import { ServiceGrid } from '@organisms/ServiceGrid';
import Link from 'next/link';

import { SERVICE_DETAILS } from './ServiceDetailShowcase';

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
      <ServiceCard.Tag variant="accentGreen">{item.tag}</ServiceCard.Tag>
      <ServiceCard.Number>{item.number}</ServiceCard.Number>
    </ServiceCard.Header>
    <ServiceCard.Title>{item.title}</ServiceCard.Title>
    <ServiceCard.Footer>
      <ServiceCard.Text>{item.text}</ServiceCard.Text>
      <ServiceCard.Cta label={item.title} />
    </ServiceCard.Footer>
  </ServiceCard>
);

export const ServiceGridShowcase = () => (
  <>
    <ServiceGrid
      items={SERVICES}
      getId={({ item }) => item.number}
      render={renderService}
    >
      <SectionLayout.Header>
        <SectionLayout.HeadingGroup>
          <SectionLayout.Eyebrow>02 Services</SectionLayout.Eyebrow>
          <SectionLayout.Title>What we do</SectionLayout.Title>
        </SectionLayout.HeadingGroup>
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
      </SectionLayout.Header>
    </ServiceGrid>
    <ServiceGrid
      items={SERVICES.slice(0, 3)}
      getId={({ item }) => item.number}
      render={renderService}
    >
      <SectionLayout.Header>
        <SectionLayout.HeadingGroup>
          <SectionLayout.Title>A grid with three items</SectionLayout.Title>
        </SectionLayout.HeadingGroup>
      </SectionLayout.Header>
    </ServiceGrid>
    <ServiceGrid
      layout="stack"
      items={SERVICE_DETAILS}
      getId={({ item }) => item.id}
      render={({ item }) => (
        <ServiceDetail>
          <ServiceDetail.Content>
            <ServiceDetail.Title>{item.title}</ServiceDetail.Title>
            <ServiceDetail.Text>{item.text}</ServiceDetail.Text>
          </ServiceDetail.Content>
        </ServiceDetail>
      )}
    >
      <SectionLayout.Header>
        <SectionLayout.HeadingGroup>
          <SectionLayout.Title>A stacked list</SectionLayout.Title>
        </SectionLayout.HeadingGroup>
      </SectionLayout.Header>
    </ServiceGrid>
  </>
);
