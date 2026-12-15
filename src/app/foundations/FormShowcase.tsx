'use client';

import {
  Field,
  type FieldElementProps,
  Form,
  focus,
  getDeepErrorEntries,
  useForm,
  type ValidPath,
} from '@formisch/react';
import { FormAlert } from '@molecules/form/FormAlert';
import {
  FormErrorSummary,
  type IFormErrorSummaryItem,
} from '@molecules/form/FormErrorSummary';
import { FormSubmitButton } from '@molecules/form/FormSubmitButton';
import { RadioChipField } from '@molecules/form/RadioChipField';
import { TextareaField } from '@molecules/form/TextareaField';
import { TextField } from '@molecules/form/TextField';
import { type TFormFieldPath } from '@typings/form';
import { hasArrayGotValues } from '@utils/primitives/boolean';
import { useState } from 'react';
import * as v from 'valibot';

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

const DEMO_SCHEMA = v.object({
  name: v.pipe(v.string('Enter your name.'), v.nonEmpty('Enter your name.')),
  email: v.pipe(
    v.string('Enter an email like name@yourbusiness.com.'),
    v.email('Enter an email like name@yourbusiness.com.'),
  ),
  phone: v.optional(v.string()),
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

const DemoForm = () => {
  const form = useForm({ schema: DEMO_SCHEMA });
  const [isFailed, setIsFailed] = useState(false);

  const summaryItems = getDeepErrorEntries(form).flatMap(({ path, errors }) =>
    hasArrayGotValues(path) ? [{ path, message: errors[0] }] : [],
  );
  const isSummaryShown =
    form.isSubmitted && !form.isSubmitting && hasArrayGotValues(summaryItems);

  const handleItemSelect = (path: TFormFieldPath) =>
    focus(form, {
      path: path as ValidPath<v.InferInput<typeof DEMO_SCHEMA>, TFormFieldPath>,
    });

  const handleSubmit = async () => {
    setIsFailed(false);
    await new Promise(resolve => setTimeout(resolve, 1500));
    setIsFailed(true);
  };

  return (
    <Form
      of={form}
      onSubmit={handleSubmit}
      className="flex max-w-lg flex-col gap-space-s"
    >
      {isSummaryShown && (
        <FormErrorSummary
          title={`Check ${summaryItems.length} things before sending`}
          items={summaryItems}
          onItemSelect={handleItemSelect}
        />
      )}
      {isFailed && (
        <FormAlert title="Your enquiry didn't send">
          Your answers are still here. Check your connection, then press Send
          enquiry again.
        </FormAlert>
      )}
      <Field
        of={form}
        path={['name']}
      >
        {field => (
          <TextField
            {...field.props}
            input={field.input}
            errors={field.errors}
            label="Name"
            autoComplete="name"
          />
        )}
      </Field>
      <Field
        of={form}
        path={['email']}
      >
        {field => (
          <TextField
            {...field.props}
            input={field.input}
            errors={field.errors}
            label="Email"
            type="email"
            autoComplete="email"
          />
        )}
      </Field>
      <Field
        of={form}
        path={['phone']}
      >
        {field => (
          <TextField
            {...field.props}
            input={field.input}
            errors={field.errors}
            label="Phone"
            type="tel"
            autoComplete="tel"
            isOptional={true}
          />
        )}
      </Field>
      <Field
        of={form}
        path={['website']}
      >
        {field => (
          <TextField
            {...field.props}
            input={field.input}
            errors={field.errors}
            label="Website"
            type="url"
            autoComplete="url"
            isOptional={true}
          />
        )}
      </Field>
      <Field
        of={form}
        path={['need']}
      >
        {field => (
          <RadioChipField
            value={field.input}
            onValueChange={field.onChange}
            errors={field.errors}
            label="What do you need?"
            items={NEED_ITEMS}
          />
        )}
      </Field>
      <Field
        of={form}
        path={['message']}
      >
        {field => (
          <TextareaField
            {...field.props}
            input={field.input}
            errors={field.errors}
            label="Message"
            hint="What does your business do, and what should the new site help with?"
          />
        )}
      </Field>
      <div>
        <FormSubmitButton
          isSending={form.isSubmitting}
          sendingLabel="Sending…"
        >
          Send enquiry
        </FormSubmitButton>
      </div>
    </Form>
  );
};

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
      <h2 className="type-label">Form</h2>
      <DemoForm />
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
        <TextField
          {...getStaticFieldProps('long')}
          input=""
          errors={[
            'Enter an email address we can reply to, written like name@yourbusiness.com, with no spaces.',
          ]}
          label="A deliberately long label to check that wrapping works on narrow screens"
          hint="A deliberately long hint that keeps going to check that it wraps onto several lines without overflowing the field."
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
