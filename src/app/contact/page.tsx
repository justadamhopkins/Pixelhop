import { CONTACT_PAGE } from '@features/page/definitions/contact';
import { ContactTemplate } from '@templates/ContactTemplate';
import { type Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Contact | Pixelhop',
  description: 'Tell us about your business and what you need.',
};

const ContactPage = () => <ContactTemplate pageData={CONTACT_PAGE} />;

export default ContactPage;
