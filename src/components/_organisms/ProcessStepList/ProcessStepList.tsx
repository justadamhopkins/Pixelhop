import { Icon } from '@atoms/Icon';
import { type IProcessStepProps, ProcessStep } from '@molecules/ProcessStep';
import {
  SectionLayout,
  type TSectionLayoutVariants,
} from '@organisms/SectionLayout';
import { type TWithoutClassName } from '@typings/utils';
import { ListRenderer } from '@utilities/ListRenderer';
import { type ComponentPropsWithoutRef } from 'react';

import { processStepListVariants } from './ProcessStepList.variants';

export type TProcessStepListItem = Pick<
  IProcessStepProps,
  'number' | 'title' | 'detail' | 'variant' | 'children'
>;

export interface IProcessStepListProps
  extends
    TSectionLayoutVariants,
    TWithoutClassName<ComponentPropsWithoutRef<'section'>> {
  items: TProcessStepListItem[];
}

export const ProcessStepList = ({
  items,
  variant,
  size,
  children,
  ...rest
}: IProcessStepListProps) => {
  const classNames = processStepListVariants();

  return (
    <SectionLayout
      {...rest}
      variant={variant}
      size={size}
    >
      {children}
      <div className={classNames.scroll}>
        <ol className={classNames.list}>
          <ListRenderer
            items={items}
            getId={({ item }) => item.number}
            render={({ item, index, self }) => (
              <>
                <li className={classNames.step}>
                  <ProcessStep
                    number={item.number}
                    title={item.title}
                    detail={item.detail}
                    variant={item.variant}
                  >
                    {item.children}
                  </ProcessStep>
                </li>
                {index < self.length - 1 && (
                  <li
                    aria-hidden="true"
                    className={classNames.arrow}
                  >
                    <Icon
                      name="process-arrow"
                      size="xl"
                    />
                  </li>
                )}
              </>
            )}
          />
        </ol>
      </div>
    </SectionLayout>
  );
};
