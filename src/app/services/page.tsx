import { SERVICES_PAGE } from '@features/page/definitions/services';
import { buildPageMetadata } from '@helpers/metadata';
import { ServicesTemplate } from '@templates/ServicesTemplate';

export const metadata = buildPageMetadata({
  title: 'Services',
  description:
    'Everything a small business needs to launch online or rebrand, from one studio.',
  path: '/services',
});

const ServicesPage = () => <ServicesTemplate pageData={SERVICES_PAGE} />;

export default ServicesPage;
