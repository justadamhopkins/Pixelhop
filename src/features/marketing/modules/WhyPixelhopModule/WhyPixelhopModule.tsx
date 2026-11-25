import { type MODULE_TYPE } from '@features/page/constants';
import { type IModuleBase } from '@features/page/types';
import { SectionHeader } from '@features/shared/components/SectionHeader';
import { type TReasonIcon } from '@molecules/ReasonItem';
import { ReasonList } from '@organisms/ReasonList';

type TReasonIconKey =
  'AI_NATIVE' | 'FAST_TURNAROUND' | 'DIRECT_TO_TEAM' | 'ATTENTION_TO_DETAIL';

const reasonIconMap = {
  AI_NATIVE: 'ai-native',
  FAST_TURNAROUND: 'fast-turnaround',
  DIRECT_TO_TEAM: 'direct-to-team',
  ATTENTION_TO_DETAIL: 'attention-to-detail',
} as const satisfies Record<TReasonIconKey, TReasonIcon>;

export interface IWhyPixelhopModuleData extends IModuleBase {
  type: typeof MODULE_TYPE.WHY_PIXELHOP;
  eyebrow: string;
  title: string;
  reasons: { icon: TReasonIconKey; title: string; text: string }[];
}

export const WhyPixelhopModule = ({
  anchorId,
  eyebrow,
  title,
  reasons,
}: IWhyPixelhopModuleData) => {
  const items = reasons.map(reason => ({
    icon: reasonIconMap[reason.icon],
    title: reason.title,
    children: reason.text,
  }));

  return (
    <ReasonList
      id={anchorId}
      variant="onPrimary"
      items={items}
    >
      <SectionHeader
        eyebrow={eyebrow}
        title={title}
      />
    </ReasonList>
  );
};
