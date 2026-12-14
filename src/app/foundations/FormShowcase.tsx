'use client';

import { type FieldElementProps } from '@formisch/react';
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
    </section>
  );
};
