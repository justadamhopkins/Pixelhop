import { type IReasonItemProps, ReasonItem } from '@molecules/ReasonItem';
import {
  type ISectionLayoutProps,
  SectionLayout,
} from '@organisms/SectionLayout';
import { ListRenderer } from '@utilities/ListRenderer';

import { reasonListVariants } from './ReasonList.variants';

export interface IReasonListProps extends Omit<
  ISectionLayoutProps,
  'children'
> {
  items: IReasonItemProps[];
}

export const ReasonList = ({ items, ...rest }: IReasonListProps) => {
  const classNames = reasonListVariants();

  return (
    <SectionLayout {...rest}>
      <ol className={classNames.list}>
        <ListRenderer
          items={items}
          getId={({ item }) => item.title}
          render={({ item }) => (
            <li className={classNames.item}>
              <ReasonItem {...item} />
            </li>
          )}
        />
      </ol>
    </SectionLayout>
  );
};
