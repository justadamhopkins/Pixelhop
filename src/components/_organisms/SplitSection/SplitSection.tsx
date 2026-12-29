import { type ComponentPropsWithoutRef } from 'react';

import {
  SectionLayout,
  type TSectionLayoutVariants,
} from '@organisms/SectionLayout';
import { type TWithoutClassName } from '@typings/utils';

import { Art } from './components/Art';
import { Copy } from './components/Copy';
import { Stage } from './components/Stage';
import { Sticker } from './components/Sticker';
import { splitSectionVariants } from './SplitSection.variants';

export interface ISplitSectionProps
  extends
    TSectionLayoutVariants,
    TWithoutClassName<ComponentPropsWithoutRef<'section'>> {}

export const SplitSection = ({
  variant,
  size,
  children,
  ...rest
}: ISplitSectionProps) => (
  <SectionLayout
    {...rest}
    variant={variant}
    size={size}
  >
    <div className={splitSectionVariants()}>{children}</div>
  </SectionLayout>
);

SplitSection.Copy = Copy;
SplitSection.Art = Art;
SplitSection.Stage = Stage;
SplitSection.Sticker = Sticker;
