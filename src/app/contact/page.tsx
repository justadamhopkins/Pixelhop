import { CONTACT_PAGE } from '@features/page/definitions/contact';
import { ContactTemplate } from '@templates/ContactTemplate';
import { type Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Contact | Pixelhop',
  description:
    'Tell us about your business and what you want to build. You will hear back from the person who builds it.',
};

const ContactPage = () => <ContactTemplate pageData={CONTACT_PAGE} />;

export default ContactPage;
