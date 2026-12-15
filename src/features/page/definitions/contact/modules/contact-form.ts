import { type TContactFormModuleData } from '@features/contact/modules/ContactFormModule';
import { MODULE_TYPE } from '@features/page/constants';

export const createContactFormModule = (): TContactFormModuleData => ({
  type: MODULE_TYPE.CONTACT_FORM,
  _key: 'contact-form',
});
