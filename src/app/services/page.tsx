import { SERVICES_PAGE } from '@features/page/definitions/services';
import { ServicesTemplate } from '@templates/ServicesTemplate';
import { type Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Services | Pixelhop',
  description:
    'Everything a small business needs to launch online or rebrand, from one studio.',
};

const ServicesPage = () => <ServicesTemplate pageData={SERVICES_PAGE} />;

export default ServicesPage;
