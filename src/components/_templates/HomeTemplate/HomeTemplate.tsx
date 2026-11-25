import { ModuleRenderer } from '@features/page/ModuleRenderer';
import { type IPageDefinition } from '@features/page/types';
import { ListRenderer } from '@utilities/ListRenderer';

export interface IHomeTemplateProps {
  pageData: IPageDefinition;
}

export const HomeTemplate = ({ pageData }: IHomeTemplateProps) => (
  <ListRenderer
    items={pageData.modules}
    getId={({ item }) => item._key}
    render={({ item }) => <ModuleRenderer module={item} />}
  />
);
