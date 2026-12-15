import * as v from 'valibot';

export const NEED_ITEMS = [
  { value: 'new-site', label: 'New site' },
  { value: 'replace', label: 'Replace my site' },
  { value: 'rebrand', label: 'Rebrand' },
  { value: 'not-sure', label: 'Not sure yet' },
];

export const NEED_FIELD_ID = 'need';

export const ENQUIRY_SCHEMA = v.object({
  name: v.pipe(v.string('Enter your name.'), v.nonEmpty('Enter your name.')),
  email: v.pipe(
    v.string('Enter an email like name@yourbusiness.com.'),
    v.email('Enter an email like name@yourbusiness.com.'),
  ),
  phone: v.optional(v.string()),
  business: v.pipe(
    v.string('Enter your business name.'),
    v.nonEmpty('Enter your business name.'),
  ),
  website: v.optional(
    v.union([
      v.literal(''),
      v.pipe(
        v.string(),
        v.url('Enter a web address like https://yourbusiness.com.'),
      ),
    ]),
  ),
  need: v.picklist(
    NEED_ITEMS.map(item => item.value),
    'Choose what you need.',
  ),
  message: v.pipe(
    v.string('Tell us about your project.'),
    v.nonEmpty('Tell us about your project.'),
  ),
});

export type TEnquiryValues = v.InferOutput<typeof ENQUIRY_SCHEMA>;
