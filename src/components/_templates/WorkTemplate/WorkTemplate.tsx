import { ModuleRenderer } from '@features/page/ModuleRenderer';
import { type TPageDefinition } from '@features/page/types';
import { ListRenderer } from '@utilities/ListRenderer';

export interface IWorkTemplateProps {
  pageData: TPageDefinition;
}

export const WorkTemplate = ({ pageData }: IWorkTemplateProps) => (
  <ListRenderer
    items={pageData.modules}
    getId={({ item }) => item._key}
    render={({ item }) => <ModuleRenderer module={item} />}
  />
);
