import { ServiceDetail } from '@molecules/ServiceDetail';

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
    <div className="flex flex-col gap-space-m pr-2.5 pb-2.5">
      {SERVICE_DETAILS.map(item => (
        <ServiceDetail
          key={item.id}
          id={item.id}
          title={item.title}
        >
          {item.text}
        </ServiceDetail>
      ))}
    </div>
    <div className="flex flex-col pr-2.5 pb-2.5">
      <ServiceDetail title="Branding and rebrands for growing businesses">
        We shape a look that fits where your business is heading. Then we roll
        it out across your site, your socials and your print.
      </ServiceDetail>
    </div>
  </section>
);
