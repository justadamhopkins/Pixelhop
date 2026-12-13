import { Button } from '@atoms/Button';
import { Icon } from '@atoms/Icon';
import { Placeholder } from '@atoms/Placeholder';
import { ServiceDetail } from '@molecules/ServiceDetail';
import { VisuallyHidden } from '@utilities/VisuallyHidden';
import Link from 'next/link';

type TServiceDetailExample = {
  id: string;
  title: string;
  text: string;
};

export const SERVICE_DETAILS: TServiceDetailExample[] = [
  {
    id: 'design',
    title: 'Website design',
    text: 'A custom design shaped around your business.',
  },
  {
    id: 'development',
    title: 'Website development',
    text: 'Fast, solid sites built with AI-native tools.',
  },
  {
    id: 'branding',
    title: 'Branding and rebrands',
    text: 'A new look, or a fresh one, that fits your business.',
  },
  {
    id: 'care',
    title: 'Care and updates',
    text: 'We keep your site up to date after launch.',
  },
];

export const ServiceDetailShowcase = () => (
  <section className="flex flex-col gap-space-m">
    <h2 className="type-label">Service detail</h2>
    <ul className="flex flex-col gap-retro-m">
      <li className="grid">
        <ServiceDetail
          id="design"
          variant="accentGreen"
        >
          <ServiceDetail.Content>
            <ServiceDetail.Title headingAs="h2">
              Website design
            </ServiceDetail.Title>
            <ServiceDetail.Text>
              A custom design shaped around your business.
            </ServiceDetail.Text>
            <Placeholder
              layout="text"
              label="[What's included]"
            />
            <Button
              as={Link}
              href="/"
              variant="accentInk"
            >
              Start your project
              <VisuallyHidden> for website design</VisuallyHidden>
              <Icon
                name="arrow-right"
                size="inherit"
              />
            </Button>
          </ServiceDetail.Content>
          <ServiceDetail.Art>
            <Icon
              name="attention-to-detail"
              size="xl"
            />
          </ServiceDetail.Art>
        </ServiceDetail>
      </li>
      <li className="grid">
        <ServiceDetail
          id="branding"
          variant="accentPink"
          layout="artStart"
        >
          <ServiceDetail.Content>
            <ServiceDetail.Title headingAs="h2">
              Branding and rebrands for growing businesses
            </ServiceDetail.Title>
            <ServiceDetail.Text>
              A new look, or a fresh one, that fits your business.
            </ServiceDetail.Text>
          </ServiceDetail.Content>
          <ServiceDetail.Art>
            <Icon
              name="ai-native"
              size="xl"
            />
          </ServiceDetail.Art>
        </ServiceDetail>
      </li>
    </ul>
  </section>
);
