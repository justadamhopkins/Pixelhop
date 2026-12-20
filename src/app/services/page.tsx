import { SERVICES_PAGE } from '@features/page/definitions/services';
import { buildPageMetadata } from '@helpers/metadata';
import { ServicesTemplate } from '@templates/ServicesTemplate';

export const metadata = buildPageMetadata({
  title: 'Web design and development services',
  description:
    'Design, development, branding and care after launch for websites and applications, from a Buckinghamshire studio. Projects start from £1,000.',
  path: '/services',
});

const ServicesPage = () => <ServicesTemplate pageData={SERVICES_PAGE} />;

export default ServicesPage;
