import { TextLink } from '@atoms/TextLink';
import { type MODULE_TYPE } from '@features/page/constants';
import { type IModuleBase } from '@features/page/types';
import { Action, type IActionData } from '@features/shared/components/Action';
import { TitleWithHighlight } from '@features/shared/components/TitleWithHighlight';
import { CallToAction } from '@organisms/CallToAction';

export interface IContactModuleData extends IModuleBase {
  type: typeof MODULE_TYPE.CONTACT;
  eyebrow: string;
  title: string;
  highlight?: string;
  intro: string;
  action: IActionData;
  email: { label: string; address: string };
}

export const ContactModule = ({
  anchorId,
  eyebrow,
  title,
  highlight,
  intro,
  action,
  email,
}: IContactModuleData) => (
  <CallToAction
    id={anchorId}
    eyebrow={eyebrow}
    title={
      <TitleWithHighlight
        title={title}
        highlight={highlight}
      />
    }
    intro={intro}
  >
    <Action
      action={action}
      variant="onInk"
      size="xl"
      hasArrow={true}
    />
    <p>
      Prefer email?{' '}
      <TextLink href={`mailto:${email.address}`}>{email.label}</TextLink>
    </p>
  </CallToAction>
);
