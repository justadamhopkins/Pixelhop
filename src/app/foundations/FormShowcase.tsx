'use client';

import { type FieldElementProps } from '@formisch/react';
import { FormAlert } from '@molecules/form/FormAlert';
import {
  FormErrorSummary,
  type IFormErrorSummaryItem,
} from '@molecules/form/FormErrorSummary';
import { FormSubmitButton } from '@molecules/form/FormSubmitButton';
import { RadioChipField } from '@molecules/form/RadioChipField';
import { TextareaField } from '@molecules/form/TextareaField';
import { TextField } from '@molecules/form/TextField';
import { useState } from 'react';

const getStaticFieldProps = (name: string): FieldElementProps => ({
  name,
  autoFocus: false,
  ref: () => {},
  onFocus: () => {},
  onChange: () => {},
  onBlur: () => {},
});

const NEED_ITEMS = [
  { value: 'new-site', label: 'New site' },
  { value: 'replace', label: 'Replace my site' },
  { value: 'rebrand', label: 'Rebrand' },
  { value: 'not-sure', label: 'Not sure yet' },
];

const SUMMARY_ITEMS: IFormErrorSummaryItem[] = [
  { path: ['name'], message: 'Enter your name.' },
  { path: ['email'], message: 'Enter an email like name@yourbusiness.com.' },
  {
    path: ['website'],
    message: 'Enter a web address like https://yourbusiness.com.',
  },
  { path: ['need'], message: 'Choose what you need.' },
  { path: ['message'], message: 'Tell us about your project.' },
];

export const FormShowcase = () => {
  const [need, setNeed] = useState('');
  const [needInvalid, setNeedInvalid] = useState('');

  return (
    <section className="flex flex-col gap-space-m">
      <h2 className="type-label">Fields</h2>
      <div className="flex max-w-lg flex-col gap-space-s">
        <TextField
          {...getStaticFieldProps('name')}
          input=""
          errors={null}
          label="Name"
          placeholder="Your name"
        />
        <TextField
          {...getStaticFieldProps('email')}
          input="hello@"
          errors={['Enter an email like name@yourbusiness.com.']}
          label="Email"
          type="email"
        />
        <TextField
          {...getStaticFieldProps('phone')}
          input=""
          errors={null}
          label="Phone"
          type="tel"
          isOptional={true}
        />
        <TextareaField
          {...getStaticFieldProps('message')}
          input=""
          errors={['Tell us about your project.']}
          label="Message"
          hint="What does your business do, and what should the new site help with?"
        />
      </div>
      <div className="flex max-w-lg flex-col gap-space-s">
        <RadioChipField
          value={need}
          onValueChange={setNeed}
          errors={null}
          label="What do you need?"
          hint="Choose one. Not sure yet is fine."
          items={NEED_ITEMS}
        />
        <RadioChipField
          value={needInvalid}
          onValueChange={setNeedInvalid}
          errors={['Choose what you need.']}
          label="What do you need?"
          hint="Choose one. Not sure yet is fine."
          items={NEED_ITEMS}
        />
      </div>
      <div className="flex max-w-lg flex-col gap-space-s">
        <FormErrorSummary
          title="Check 5 things before sending"
          items={SUMMARY_ITEMS}
          onItemSelect={path =>
            document.getElementById(String(path[0]))?.focus()
          }
        />
        <FormAlert title="Your enquiry didn't send">
          Your answers are still here. Check your connection, then press Send
          enquiry again.
        </FormAlert>
      </div>
      <div className="flex flex-wrap items-center gap-space-s">
        <FormSubmitButton
          isSending={false}
          sendingLabel="Sending…"
        >
          Send enquiry
        </FormSubmitButton>
        <FormSubmitButton
          isSending={true}
          sendingLabel="Sending…"
        >
          Send enquiry
        </FormSubmitButton>
      </div>
    </section>
  );
};
