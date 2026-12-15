import { ActionGroup } from '@atoms/ActionGroup';
import { BrowserSlot } from '@atoms/BrowserSlot';
import { type MODULE_TYPE } from '@features/page/constants';
import { type TModuleBase } from '@features/page/types';
import { Action, type TAction } from '@features/shared/components/Action';
import { CallToAction } from '@organisms/CallToAction';
import { SectionLayout } from '@organisms/SectionLayout';

export type TNextLaunchModuleData = TModuleBase & {
  type: typeof MODULE_TYPE.NEXT_LAUNCH;
  title: string;
  action: TAction;
  slotLabel: string;
};

export const NextLaunchModule = ({
  anchorId,
  title,
  action,
  slotLabel,
}: TNextLaunchModuleData) => (
  <CallToAction
    id={anchorId}
    variant="onPrimary"
  >
    <CallToAction.Copy>
      <SectionLayout.Title size="displayL">{title}</SectionLayout.Title>
      <ActionGroup>
        <Action
          action={action}
          variant="onPrimary"
          icon="arrow-right"
        />
      </ActionGroup>
    </CallToAction.Copy>
    <BrowserSlot aria-hidden="true">{slotLabel}</BrowserSlot>
  </CallToAction>
);
