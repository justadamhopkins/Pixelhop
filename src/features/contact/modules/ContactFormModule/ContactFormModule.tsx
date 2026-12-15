import { sendEnquiry } from '@features/contact/actions/sendEnquiry';
import { ContactForm } from '@features/contact/components/ContactForm';
import { type MODULE_TYPE } from '@features/page/constants';
import { type TModuleBase } from '@features/page/types';
import { SectionLayout } from '@organisms/SectionLayout';

export type TContactFormModuleData = TModuleBase & {
  type: typeof MODULE_TYPE.CONTACT_FORM;
};

export const ContactFormModule = ({ anchorId }: TContactFormModuleData) => (
  <SectionLayout
    id={anchorId}
    variant="primary"
  >
    <ContactForm onSend={sendEnquiry} />
  </SectionLayout>
);
