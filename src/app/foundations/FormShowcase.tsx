'use client';

import { FieldError } from '@atoms/form/FieldError';
import { FieldHint } from '@atoms/form/FieldHint';
import { Input } from '@atoms/form/Input';
import { Label } from '@atoms/form/Label';
import { RadioChipGroup } from '@atoms/form/RadioChipGroup';
import { Textarea } from '@atoms/form/Textarea';
import { Field } from '@base-ui/react/field';
import { useState } from 'react';

const FIELD_CLASSES = 'flex max-w-sm flex-col gap-2';

export const FormShowcase = () => {
  const [need, setNeed] = useState('');

  return (
    <section className="flex flex-col gap-space-m">
      <h2 className="type-label">Form atoms</h2>
      <Field.Root className={FIELD_CLASSES}>
        <Label>Idle</Label>
        <Input />
      </Field.Root>
      <Field.Root className={FIELD_CLASSES}>
        <Label>Placeholder</Label>
        <Input placeholder="Your name" />
      </Field.Root>
      <Field.Root className={FIELD_CLASSES}>
        <Label isOptional={true}>Optional</Label>
        <Input />
      </Field.Root>
      <Field.Root className={FIELD_CLASSES}>
        <Label>With hint</Label>
        <Input />
        <FieldHint>A short hint under the field.</FieldHint>
      </Field.Root>
      <Field.Root className={FIELD_CLASSES}>
        <Label>Textarea</Label>
        <Textarea />
      </Field.Root>
      <Field.Root
        invalid={true}
        className={FIELD_CLASSES}
      >
        <Label>Invalid</Label>
        <FieldError errors={['Enter your name.']} />
        <Input />
      </Field.Root>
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
