import { type MODULE_TYPE } from '@features/page/constants';
import { type TModuleBase } from '@features/page/types';
import { SectionHeader } from '@features/shared/components/SectionHeader';
import { ReasonList, type TReasonListItem } from '@organisms/ReasonList';

export type TReason = {
  title: string;
  text: string;
};

export type TWhyPixelhopModuleData = TModuleBase & {
  type: typeof MODULE_TYPE.WHY_PIXELHOP;
  title: string;
  reasons: TReason[];
};

const transformReasons = (reasons: TReason[]): TReasonListItem[] =>
  reasons.map(reason => ({
    title: reason.title,
    children: reason.text,
  }));

export const WhyPixelhopModule = ({
  anchorId,
  title,
  reasons,
}: TWhyPixelhopModuleData) => (
  <ReasonList
    id={anchorId}
    variant="accentGreen"
    items={transformReasons(reasons)}
  >
    <SectionHeader title={title} />
  </ReasonList>
);
