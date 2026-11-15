'use client';

import { ServiceCard } from '@molecules/ServiceCard';
import Link from 'next/link';

const SERVICES = [
  {
    tag: 'Design',
    tagVariant: 'accentGreen',
    number: '01',
    title: 'Website design',
    text: 'A custom design shaped around your business.',
  },
  {
    tag: 'Build',
    tagVariant: 'accentGreen',
    number: '02',
    title: 'Website build',
    text: 'Fast, accessible sites built with modern tools.',
  },
  {
    tag: 'Brand',
    tagVariant: 'accentGreen',
    number: '03',
    title: 'Branding',
    text: 'A logo and look that people remember.',
  },
  {
    tag: 'Support',
    tagVariant: 'accentPink',
    number: '04',
    title: 'A deliberately long service title that has to wrap at 320px',
    text: 'Ongoing help once the site is live. Accent pink shows the tagVariant prop.',
  },
] as const;

export const ServiceCardShowcase = () => (
  <section className="flex flex-col gap-space-m">
    <h2 className="type-label">Service card</h2>
    <ul className="grid grid-cols-1 gap-space-l md:grid-cols-2">
      {SERVICES.map(({ tag, tagVariant, number, title, text }, index) => (
        <li key={number}>
          {index % 3 === 0 ? (
            <ServiceCard
              as={Link}
              href="/"
            >
              <ServiceCard.Header>
                <ServiceCard.Tag variant={tagVariant}>{tag}</ServiceCard.Tag>
                <ServiceCard.Number>{number}</ServiceCard.Number>
              </ServiceCard.Header>
              <ServiceCard.Title>{title}</ServiceCard.Title>
              <ServiceCard.Text>{text}</ServiceCard.Text>
              <ServiceCard.Cta>Learn more</ServiceCard.Cta>
            </ServiceCard>
          ) : index % 3 === 1 ? (
            <ServiceCard>
              <ServiceCard.Header>
                <ServiceCard.Tag variant={tagVariant}>{tag}</ServiceCard.Tag>
                <ServiceCard.Number>{number}</ServiceCard.Number>
              </ServiceCard.Header>
              <ServiceCard.Title>{title}</ServiceCard.Title>
              <ServiceCard.Text>{text}</ServiceCard.Text>
              <ServiceCard.Cta
                as={Link}
                href="/"
              >
                Learn more
              </ServiceCard.Cta>
            </ServiceCard>
          ) : (
            <ServiceCard>
              <ServiceCard.Header>
                <ServiceCard.Tag variant={tagVariant}>{tag}</ServiceCard.Tag>
                <ServiceCard.Number>{number}</ServiceCard.Number>
              </ServiceCard.Header>
              <ServiceCard.Title>{title}</ServiceCard.Title>
              <ServiceCard.Text>{text}</ServiceCard.Text>
              <ServiceCard.Cta
                as="button"
                type="button"
              >
                Learn more
              </ServiceCard.Cta>
            </ServiceCard>
          )}
        </li>
      ))}
    </ul>
  </section>
);
