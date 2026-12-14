'use client';

import { Icon } from '@atoms/Icon';
import { ServiceCard } from '@molecules/ServiceCard';

export const ServiceCardShowcase = () => (
  <section className="flex flex-col gap-space-m">
    <h2 className="type-label">Service card</h2>
    <p>Feature (with art), regular and wide. Shape comes from the grid.</p>
    <ul className="grid grid-cols-1 gap-retro-m sm:grid-cols-2 lg:grid-cols-3">
      <li className="grid sm:col-span-2 lg:col-span-1 lg:row-span-2">
        <ServiceCard variant="accentGreen">
          <ServiceCard.Title
            href="/"
            size="titleL"
          >
            Website design
          </ServiceCard.Title>
          <ServiceCard.Art>
            <Icon
              name="attention-to-detail"
              size="fill"
            />
          </ServiceCard.Art>
          <ServiceCard.Footer>
            <ServiceCard.Text>
              A custom design shaped around your business.
            </ServiceCard.Text>
            <ServiceCard.Cta label="Website design" />
          </ServiceCard.Footer>
        </ServiceCard>
      </li>
      <li className="grid">
        <ServiceCard variant="accentBlue">
          <ServiceCard.Title href="/">Website development</ServiceCard.Title>
          <ServiceCard.Footer>
            <ServiceCard.Text>
              Sites that load fast and work on phones.
            </ServiceCard.Text>
            <ServiceCard.Cta label="Website development" />
          </ServiceCard.Footer>
        </ServiceCard>
      </li>
      <li className="grid">
        <ServiceCard variant="accentPink">
          <ServiceCard.Header>
            <ServiceCard.Tag>Brand</ServiceCard.Tag>
            <ServiceCard.Number>03</ServiceCard.Number>
          </ServiceCard.Header>
          <ServiceCard.Title href="/">
            A deliberately long service title that has to wrap at 320px
          </ServiceCard.Title>
          <ServiceCard.Footer>
            <ServiceCard.Text>
              A new look, or a fresh one, that fits your business.
            </ServiceCard.Text>
            <ServiceCard.Cta label="Branding and rebrands" />
          </ServiceCard.Footer>
        </ServiceCard>
      </li>
      <li className="grid sm:col-span-2">
        <ServiceCard variant="accentYellow">
          <ServiceCard.Title href="/">Care and updates</ServiceCard.Title>
          <ServiceCard.Footer>
            <ServiceCard.Text>
              We keep your site up to date after launch.
            </ServiceCard.Text>
            <ServiceCard.Cta label="Care and updates" />
          </ServiceCard.Footer>
        </ServiceCard>
      </li>
    </ul>
  </section>
);
