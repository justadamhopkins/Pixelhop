'use client';

import { Card } from '@atoms/Card';
import { Heading } from '@atoms/Heading';
import { Action } from '@features/shared/components/Action';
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
  NEED_FIELD_ID,
  NEED_ITEMS,
  type TEnquiryValues,
} from './enquirySchema';
import { useEnquirySubmission } from './useEnquirySubmission';

const PROJECT_DETAILS_TITLE = 'Project details';
const REQUIRED_NOTE = 'All fields required unless marked optional';
const NEED_HINT = 'Choose one. Not sure yet is fine.';
const MESSAGE_HINT =
  'What does your business do, and what should the new site help with?';
const FAILED_TITLE = "Your enquiry didn't send";
const FAILED_BODY =
  'Your answers are still here. Check your connection, then press Send enquiry again.';
const SEND_LABEL = 'Send enquiry';
const SENDING_LABEL = 'Sending…';
const SENDING_STATUS = 'Sending your message';
const PRIVACY_NOTE = 'We only use your details to reply to you.';
const SENT_TITLE = "Thanks. We've got it.";
const SENT_LEDE =
  "We'll reply by email within [reply time]. Here's what happens next.";
const NEXT_STEPS = [
  {
    lead: 'Chat.',
    text: 'We have a chat about your business and what you need.',
  },
  { lead: 'Design.', text: 'We design your site and shape it with you.' },
  { lead: 'Build.', text: 'We build it. You see it as it goes.' },
  { lead: 'Launch.', text: 'Your new site goes live.' },
];

const transformSummaryTitle = (count: number) =>
  `Check ${count} ${count === 1 ? 'thing' : 'things'} before sending`;

export interface IContactForm {
  onSend: (values: TEnquiryValues) => Promise<TFormActionResult>;
}

export const ContactForm = ({ onSend }: IContactForm) => {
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
        title={SENT_TITLE}
        lede={SENT_LEDE}
      >
        <Confirmation.Steps>
          <ListRenderer
            items={NEXT_STEPS}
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
            action={{ label: 'See our latest project', href: '/work' }}
            icon="arrow-right"
          />
          <Action
            action={{ label: 'See how we work', href: '/services' }}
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
        size="lg"
      >
        <Card rotate="tilt">
          <div className="flex flex-col gap-retro-xl">
            <div className="flex flex-col gap-retro-3xs">
              <Heading
                as="h2"
                size="titleM"
              >
                {PROJECT_DETAILS_TITLE}
              </Heading>
              <p className="type-retro-small font-semibold">{REQUIRED_NOTE}</p>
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
                title={FAILED_TITLE}
                headingAs="h3"
              >
                {FAILED_BODY}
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
              <div
                id={NEED_FIELD_ID}
                className="sm:col-span-2"
              >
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
                      hint={NEED_HINT}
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
                      hint={MESSAGE_HINT}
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
                {SEND_LABEL}
              </FormSubmitButton>
              <p className="type-retro-small font-semibold">{PRIVACY_NOTE}</p>
            </div>
          </div>
        </Card>
      </Card>
    </Form>
  );
};
