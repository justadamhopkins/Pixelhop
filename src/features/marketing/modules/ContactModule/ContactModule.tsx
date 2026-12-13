import { TextLink } from '@atoms/TextLink';
import { type MODULE_TYPE } from '@features/page/constants';
import { type TModuleBase } from '@features/page/types';
import { Action, type TAction } from '@features/shared/components/Action';
import { HighlightTitle } from '@features/shared/components/HighlightTitle';
import { CallToAction } from '@organisms/CallToAction';

export type TEmailLink = {
  label: string;
  address: string;
};

export type TContactModuleData = TModuleBase & {
  type: typeof MODULE_TYPE.CONTACT;
  eyebrow: string;
  title: string;
  highlight?: string;
  intro: string;
  action: TAction;
  email: TEmailLink;
};

export const ContactModule = ({
  anchorId,
  eyebrow,
  title,
  highlight,
  intro,
  action,
  email,
}: TContactModuleData) => (
  <CallToAction
    id={anchorId}
    eyebrow={eyebrow}
    title={
      <HighlightTitle
        title={title}
        highlight={highlight}
      />
    }
    intro={intro}
  >
    <Action
      action={action}
      size="lg"
      hasArrow={true}
    />
    <p>
      Prefer email?{' '}
      <TextLink
        variant="onInk"
        href={`mailto:${email.address}`}
      >
        {email.label}
      </TextLink>
    </p>
  </CallToAction>
);
