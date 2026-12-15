import { sendEnquiry } from '@features/contact/actions/sendEnquiry';
import {
  ContactForm,
  type TContactFormCopy,
} from '@features/contact/components/ContactForm';
import { type MODULE_TYPE } from '@features/page/constants';
import { type TModuleBase } from '@features/page/types';
import { SectionLayout } from '@organisms/SectionLayout';

export type TContactFormModuleData = TModuleBase &
  TContactFormCopy & {
    type: typeof MODULE_TYPE.CONTACT_FORM;
  };

export const ContactFormModule = ({
  anchorId,
  ...copy
}: TContactFormModuleData) => (
  <SectionLayout
    id={anchorId}
    variant="primary"
  >
    <ContactForm
      {...copy}
      onSend={sendEnquiry}
    />
  </SectionLayout>
);
