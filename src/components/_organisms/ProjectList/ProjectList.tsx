import { type ComponentPropsWithoutRef } from 'react';

import {
  SectionLayout,
  type TSectionLayoutVariants,
} from '@organisms/SectionLayout';
import { type TWithoutClassName } from '@typings/utils';

import { Footer } from './components/Footer';
import { Items } from './components/Items';

export interface IProjectListProps
  extends
    TSectionLayoutVariants,
    TWithoutClassName<ComponentPropsWithoutRef<'section'>> {}

export const ProjectList = ({
  variant,
  size,
  children,
  ...rest
}: IProjectListProps) => (
  <SectionLayout
    {...rest}
    variant={variant}
    size={size}
  >
    {children}
  </SectionLayout>
);

ProjectList.Items = Items;
ProjectList.Footer = Footer;
