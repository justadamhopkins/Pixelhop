import { Sticker } from '@atoms/Sticker';
import { type MODULE_TYPE } from '@features/page/constants';
import { type IModuleBase } from '@features/page/types';
import { SectionHeader } from '@features/shared/components/SectionHeader';
import {
  ProcessStepList,
  type TProcessStepListItem,
} from '@organisms/ProcessStepList';

const stepVariantMap = {
  false: 'primary',
  true: 'accentYellow',
} as const satisfies Record<`${boolean}`, TProcessStepListItem['variant']>;

export interface IHowWeWorkModuleData extends IModuleBase {
  type: typeof MODULE_TYPE.HOW_WE_WORK;
  eyebrow: string;
  title: string;
  note?: string;
  steps: { number: string; title: string; text: string }[];
}

const adaptSteps = (
  steps: IHowWeWorkModuleData['steps'],
): TProcessStepListItem[] =>
  steps.map((step, index) => {
    const isLast = index === steps.length - 1;

    return {
      number: step.number,
      title: step.title,
      children: step.text,
      variant: stepVariantMap[`${isLast}`],
    };
  });

export const HowWeWorkModule = ({
  anchorId,
  eyebrow,
  title,
  note,
  steps,
}: IHowWeWorkModuleData) => (
  <ProcessStepList
    id={anchorId}
    items={adaptSteps(steps)}
  >
    <SectionHeader
      eyebrow={eyebrow}
      title={title}
    >
      {note && (
        <Sticker
          variant="primary"
          case="sentence"
        >
          {note}
        </Sticker>
      )}
    </SectionHeader>
  </ProcessStepList>
);
