'use client';

import { RadioChipGroup } from '@atoms/form/RadioChipGroup';
import { type FieldElementProps } from '@formisch/react';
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

export const FormShowcase = () => {
  const [need, setNeed] = useState('');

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
      <h2 className="type-label">Radio chips</h2>
      <RadioChipGroup
        value={need}
        onValueChange={setNeed}
        aria-label="What do you need?"
      >
        <RadioChipGroup.Item
          value="new-site"
          label="New site"
        />
        <RadioChipGroup.Item
          value="replace"
          label="Replace my site"
        />
        <RadioChipGroup.Item
          value="rebrand"
          label="Rebrand"
        />
        <RadioChipGroup.Item
          value="not-sure"
          label="Not sure yet"
        />
      </RadioChipGroup>
    </section>
  );
};
