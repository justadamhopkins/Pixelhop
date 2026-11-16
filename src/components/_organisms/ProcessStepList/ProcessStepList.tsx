import { Icon } from '@atoms/Icon';
import { type IProcessStepProps, ProcessStep } from '@molecules/ProcessStep';
import {
  type ISectionLayoutProps,
  SectionLayout,
} from '@organisms/SectionLayout';
import { ListRenderer } from '@utilities/ListRenderer';

import { processStepListVariants } from './ProcessStepList.variants';

export interface IProcessStepListProps extends Omit<
  ISectionLayoutProps,
  'children'
> {
  items: IProcessStepProps[];
}

export const ProcessStepList = ({ items, ...rest }: IProcessStepListProps) => {
  const classNames = processStepListVariants();

  return (
    <SectionLayout {...rest}>
      <div className={classNames.scroll}>
        <ol className={classNames.list}>
          <ListRenderer
            items={items}
            getId={({ item }) => item.number}
            render={({ item, index, self }) => (
              <>
                <li className={classNames.step}>
                  <ProcessStep {...item} />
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
