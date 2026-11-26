import { ModuleRenderer } from '@features/page/ModuleRenderer';
import { type TPageDefinition } from '@features/page/types';
import { ListRenderer } from '@utilities/ListRenderer';

export interface IHomeTemplateProps {
  pageData: TPageDefinition;
}

export const HomeTemplate = ({ pageData }: IHomeTemplateProps) => (
  <ListRenderer
    items={pageData.modules}
    getId={({ item }) => item._key}
    render={({ item }) => <ModuleRenderer module={item} />}
  />
);
