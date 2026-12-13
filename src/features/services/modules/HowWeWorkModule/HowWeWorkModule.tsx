import { type IStickerProps, Sticker } from '@atoms/Sticker';
import { type MODULE_TYPE } from '@features/page/constants';
import { type TAccent, type TModuleBase } from '@features/page/types';
import { SectionHeader } from '@features/shared/components/SectionHeader';
import {
  type IProcessStepListProps,
  ProcessStepList,
  type TProcessStepListItem,
} from '@organisms/ProcessStepList';

const accentLookMap = {
  none: {
    section: 'primary',
    note: 'accentYellow',
    lastStep: 'accentYellow',
  },
  yellow: {
    section: 'onPrimary',
    note: 'primary',
    lastStep: 'accentInk',
  },
  pink: {
    section: 'accentPink',
    note: 'primary',
    lastStep: 'accentInk',
  },
  blue: {
    section: 'accentBlue',
    note: 'primary',
    lastStep: 'accentInk',
  },
} as const satisfies Record<
  TAccent | 'none',
  {
    section: IProcessStepListProps['variant'];
    note: IStickerProps['variant'];
    lastStep: TProcessStepListItem['variant'];
  }
>;

export type TProcessStep = {
  number: string;
  title: string;
  text: string;
};

export type THowWeWorkModuleData = TModuleBase & {
  type: typeof MODULE_TYPE.HOW_WE_WORK;
  eyebrow: string;
  title: string;
  note?: string;
  steps: TProcessStep[];
};

const transformSteps = (
  steps: TProcessStep[],
  lastStepVariant: TProcessStepListItem['variant'],
): TProcessStepListItem[] => {
  const stepVariantMap = {
    false: 'primary',
    true: lastStepVariant,
  } as const satisfies Record<`${boolean}`, TProcessStepListItem['variant']>;

  return steps.map((step, index) => {
    const isLast = index === steps.length - 1;

    return {
      number: step.number,
      title: step.title,
      children: step.text,
      variant: stepVariantMap[`${isLast}`],
    };
  });
};

export const HowWeWorkModule = ({
  anchorId,
  appearance,
  eyebrow,
  title,
  note,
  steps,
}: THowWeWorkModuleData) => {
  const look = accentLookMap[appearance?.accent ?? 'none'];

  return (
    <ProcessStepList
      id={anchorId}
      variant={look.section}
      items={transformSteps(steps, look.lastStep)}
    >
      <SectionHeader
        eyebrow={eyebrow}
        title={title}
      >
        {note && (
          <Sticker
            variant={look.note}
            isDecorative={false}
          >
            {note}
          </Sticker>
        )}
      </SectionHeader>
    </ProcessStepList>
  );
};
