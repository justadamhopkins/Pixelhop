import { SERVICES_PAGE } from '@features/page/definitions/services';
import { ServicesTemplate } from '@templates/ServicesTemplate';
import { type Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Services | Pixelhop',
  description:
    'Design, development, branding and care after launch for websites and applications, all from one studio.',
};

const ServicesPage = () => <ServicesTemplate pageData={SERVICES_PAGE} />;

export default ServicesPage;
