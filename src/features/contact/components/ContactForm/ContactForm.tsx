'use client';

import { Card } from '@atoms/Card';
import { Heading } from '@atoms/Heading';
import { Action, type TAction } from '@features/shared/components/Action';
import { Field, Form, useForm } from '@formisch/react';
import { FormAlert } from '@molecules/form/FormAlert';
import { FormErrorSummary } from '@molecules/form/FormErrorSummary';
import { FormSubmitButton } from '@molecules/form/FormSubmitButton';
import { RadioChipField } from '@molecules/form/RadioChipField';
import { TextareaField } from '@molecules/form/TextareaField';
import { TextField } from '@molecules/form/TextField';
import { NextStep } from '@molecules/NextStep';
import { Confirmation } from '@organisms/Confirmation';
import { type TFormActionResult } from '@typings/form';
import { ListRenderer } from '@utilities/ListRenderer';
import { VisuallyHidden } from '@utilities/VisuallyHidden';
import { useEffect, useEffectEvent, useRef } from 'react';

import {
  ENQUIRY_SCHEMA,
  NEED_ITEMS,
  type TEnquiryValues,
} from './enquirySchema';
import { useEnquirySubmission } from './useEnquirySubmission';

const SENDING_LABEL = 'Sending…';
const SENDING_STATUS = 'Sending your message';

const transformSummaryTitle = (count: number) =>
  `Check ${count} ${count === 1 ? 'thing' : 'things'} before sending`;

export type TContactFormCopy = {
  title: string;
  requiredNote: string;
  needHint: string;
  messageHint: string;
  sendLabel: string;
  privacyNote: string;
  failed: { title: string; body: string };
  sent: {
    title: string;
    lede: string;
    steps: { lead: string; text: string }[];
    primaryAction: TAction;
    secondaryAction: TAction;
  };
};

export interface IContactForm extends TContactFormCopy {
  onSend: (values: TEnquiryValues) => Promise<TFormActionResult>;
}

export const ContactForm = ({
  onSend,
  title,
  requiredNote,
  needHint,
  messageHint,
  sendLabel,
  privacyNote,
  failed,
  sent,
}: IContactForm) => {
  const form = useForm({ schema: ENQUIRY_SCHEMA });
  const {
    handleSubmit,
    isSending,
    isSendFailed,
    isSent,
    isSummaryShown,
    summaryItems,
    focusField,
  } = useEnquirySubmission(form, onSend);
  const summaryRef = useRef<HTMLDivElement>(null);
  const confirmationRef = useRef<HTMLDivElement>(null);

  const focusSummary = useEffectEvent(() => {
    if (isSummaryShown) {
      summaryRef.current?.focus();
    }
  });

  useEffect(() => {
    if (!isSending) {
      focusSummary();
    }
  }, [isSending]);

  useEffect(() => {
    if (isSent) {
      confirmationRef.current?.focus();
    }
  }, [isSent]);

  if (isSent) {
    return (
      <Confirmation
        ref={confirmationRef}
        title={sent.title}
        lede={sent.lede}
      >
        <Confirmation.Steps>
          <ListRenderer
            items={sent.steps}
            getId={({ item }) => item.lead}
            render={({ item, index }) => (
              <NextStep
                as="li"
                number={String(index + 1)}
                lead={item.lead}
              >
                {item.text}
              </NextStep>
            )}
          />
        </Confirmation.Steps>
        <Confirmation.Actions>
          <Action
            action={sent.primaryAction}
            icon="arrow-right"
          />
          <Action
            action={sent.secondaryAction}
            variant="secondary"
          />
        </Confirmation.Actions>
      </Confirmation>
    );
  }

  return (
    <Form
      of={form}
      onSubmit={handleSubmit}
    >
      <Card
        variant="accentYellow"
        size="fluidMd"
      >
        <Card
          size="fluidLg"
          rotate="tilt"
        >
          <div className="flex flex-col gap-retro-xl">
            <div className="flex flex-col gap-retro-3xs">
              <Heading
                as="h2"
                size="titleM"
              >
                {title}
              </Heading>
              <p className="type-retro-small font-semibold">{requiredNote}</p>
            </div>
            <VisuallyHidden>
              <span role="status">{isSending ? SENDING_STATUS : ''}</span>
            </VisuallyHidden>
            {isSummaryShown && (
              <FormErrorSummary
                ref={summaryRef}
                title={transformSummaryTitle(summaryItems.length)}
                headingAs="h3"
                items={summaryItems}
                onItemSelect={focusField}
              />
            )}
            {isSendFailed && (
              <FormAlert
                title={failed.title}
                headingAs="h3"
              >
                {failed.body}
              </FormAlert>
            )}
            <div className="grid grid-cols-1 gap-retro-xl sm:grid-cols-2">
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
                path={['business']}
              >
                {field => (
                  <TextField
                    {...field.props}
                    input={field.input}
                    errors={field.errors}
                    label="Business name"
                    autoComplete="organization"
                  />
                )}
              </Field>
              <div className="sm:col-span-2">
                <Field
                  of={form}
                  path={['website']}
                >
                  {field => (
                    <TextField
                      {...field.props}
                      input={field.input}
                      errors={field.errors}
                      label="Current website"
                      type="url"
                      autoComplete="url"
                      isOptional={true}
                    />
                  )}
                </Field>
              </div>
              <div className="sm:col-span-2">
                <Field
                  of={form}
                  path={['need']}
                >
                  {field => (
                    <RadioChipField
                      value={field.input}
                      onValueChange={field.onChange}
                      errors={field.errors}
                      inputRef={field.props.ref}
                      onFocus={field.props.onFocus}
                      onBlur={field.props.onBlur}
                      label="What do you need?"
                      hint={needHint}
                      items={NEED_ITEMS}
                    />
                  )}
                </Field>
              </div>
              <div className="sm:col-span-2">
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
                      hint={messageHint}
                    />
                  )}
                </Field>
              </div>
            </div>
            <div className="flex flex-wrap items-center gap-retro-m">
              <FormSubmitButton
                isSending={isSending}
                sendingLabel={SENDING_LABEL}
              >
                {sendLabel}
              </FormSubmitButton>
              <p className="type-retro-small font-semibold">{privacyNote}</p>
            </div>
          </div>
        </Card>
      </Card>
    </Form>
  );
};
