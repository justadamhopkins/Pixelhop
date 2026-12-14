import { Highlight } from '@atoms/Highlight';
import { TextLink } from '@atoms/TextLink';
import {
  SectionLayout,
  type TSectionLayoutVariants,
} from '@organisms/SectionLayout';
import { type ReactNode } from 'react';

const headingVariantMap = {
  primary: 'primary',
  onPrimary: 'primary',
  accentBlue: 'primary',
  accentPink: 'primary',
  accentGreen: 'primary',
  onInk: 'onInk',
} as const satisfies Record<
  NonNullable<TSectionLayoutVariants['variant']>,
  'primary' | 'onInk'
>;

interface IDemoProps extends TSectionLayoutVariants {
  eyebrow?: string;
  title: ReactNode;
  intro?: string;
  action?: ReactNode;
  children: ReactNode;
}

const Demo = ({
  eyebrow,
  title,
  intro,
  action,
  variant = 'primary',
  size,
  children,
}: IDemoProps) => {
  const headingVariant = headingVariantMap[variant];

  return (
    <SectionLayout
      variant={variant}
      size={size}
    >
      <SectionLayout.Header>
        <SectionLayout.HeadingGroup>
          {eyebrow && (
            <SectionLayout.Eyebrow variant={headingVariant}>
              {eyebrow}
            </SectionLayout.Eyebrow>
          )}
          <SectionLayout.Title variant={headingVariant}>
            {title}
          </SectionLayout.Title>
          {intro && (
            <SectionLayout.Intro variant={headingVariant}>
              {intro}
            </SectionLayout.Intro>
          )}
        </SectionLayout.HeadingGroup>
        {action}
      </SectionLayout.Header>
      {children}
    </SectionLayout>
  );
};

export const SectionLayoutShowcase = () => (
  <>
    <Demo
      eyebrow="01 Primary"
      title="Section on paper"
      intro="The default section. Heading group, then the body."
    >
      <p>Body content.</p>
    </Demo>
    <Demo
      variant="onPrimary"
      eyebrow="02 On primary"
      title="Section on yellow"
    >
      <p>Body content.</p>
    </Demo>
    <Demo
      variant="accentBlue"
      eyebrow="03 Accent blue"
      title="Section on blue"
    >
      <p>Body content.</p>
    </Demo>
    <Demo
      variant="accentPink"
      eyebrow="04 Accent pink"
      title="Section on pink"
    >
      <p>Body content.</p>
    </Demo>
    <Demo
      variant="accentGreen"
      eyebrow="04 Accent green"
      title="Section on green"
    >
      <p>Body content.</p>
    </Demo>
    <Demo
      variant="onInk"
      eyebrow="05 On ink"
      title="Section on ink"
      intro="Eyebrow, heading, intro and link are all light on ink."
      action={<TextLink href="/">Action link</TextLink>}
    >
      <p>
        Body content with an <a href="/">inline link</a>.
      </p>
    </Demo>
    <Demo
      eyebrow="06 Action"
      title="Section with an action"
      action={<TextLink href="/">See all</TextLink>}
    >
      <p>The action sits right of the heading and wraps below on mobile.</p>
    </Demo>
    <Demo
      eyebrow="06 Note"
      title="Section with a note"
      action={
        <SectionLayout.Note>
          Fast turnaround: chat to launch in [X] weeks
        </SectionLayout.Note>
      }
    >
      <p>The note sits right of the heading and balances its lines.</p>
    </Demo>
    <Demo
      size="sm"
      title="Small size"
    >
      <p>Smaller vertical padding.</p>
    </Demo>
    <Demo
      variant="accentBlue"
      eyebrow="07 Long title"
      title={
        <>
          A long section title that has to <Highlight>wrap at 320px</Highlight>
        </>
      }
      intro="We start with a short chat to understand your business, your customers and what you want your website to do."
    >
      <p>Body content.</p>
    </Demo>
  </>
);
