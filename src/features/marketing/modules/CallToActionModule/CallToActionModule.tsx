import { type MODULE_TYPE } from '@features/page/constants';
import { type TModuleBase } from '@features/page/types';
import { Action, type TAction } from '@features/shared/components/Action';
import { HighlightTitle } from '@features/shared/components/HighlightTitle';
import { CallToAction } from '@organisms/CallToAction';

export type TCallToActionModuleData = TModuleBase & {
  type: typeof MODULE_TYPE.CALL_TO_ACTION;
  title: string;
  highlight?: string;
  action: TAction;
};

export const CallToActionModule = ({
  anchorId,
  title,
  highlight,
  action,
}: TCallToActionModuleData) => (
  <CallToAction
    id={anchorId}
    title={
      <HighlightTitle
        title={title}
        highlight={highlight}
      />
    }
  >
    <Action
      action={action}
      variant="onInk"
      size="xl"
      hasArrow={true}
    />
  </CallToAction>
);
