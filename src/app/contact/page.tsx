import { CONTACT_PAGE } from '@features/page/definitions/contact';
import { buildPageMetadata } from '@helpers/metadata';
import { ContactTemplate } from '@templates/ContactTemplate';

export const metadata = buildPageMetadata({
  title: 'Contact',
  description:
    'Tell us about your business and what you want to build. You will hear back from the person who builds it.',
  path: '/contact',
});

const ContactPage = () => <ContactTemplate pageData={CONTACT_PAGE} />;

export default ContactPage;
