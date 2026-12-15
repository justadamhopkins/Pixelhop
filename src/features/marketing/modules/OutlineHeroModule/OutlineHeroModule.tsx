import { TextLink } from '@atoms/TextLink';
import { type MODULE_TYPE } from '@features/page/constants';
import { type TAccent, type TModuleBase } from '@features/page/types';
import { OutlineHero, type IOutlineHeroProps } from '@organisms/OutlineHero';
import { type TMaybeUndefined } from '@typings/utils';

export type TOutlineHeroModuleData = TModuleBase & {
  type: typeof MODULE_TYPE.OUTLINE_HERO;
  title: string;
  intro?: string;
  email?: string;
};

const transformAccent = (
  accent: TMaybeUndefined<TAccent>,
): IOutlineHeroProps['variant'] => {
  if (accent === 'blue') {
    return 'accentBlue';
  }

  if (accent === 'pink') {
    return 'accentPink';
  }

  return 'accentGreen';
};

export const OutlineHeroModule = ({
  anchorId,
  appearance,
  title,
  intro,
  email,
}: TOutlineHeroModuleData) => (
  <OutlineHero
    id={anchorId}
    variant={transformAccent(appearance?.accent)}
    size="fill"
    text={title}
    markCharacter="o"
    lede={intro}
  >
    {email && <TextLink href={`mailto:${email}`}>{email}</TextLink>}
  </OutlineHero>
);
