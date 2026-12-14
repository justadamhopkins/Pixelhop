import { ModuleRenderer } from '@features/page/ModuleRenderer';
import { type TPageDefinition } from '@features/page/types';
import { ListRenderer } from '@utilities/ListRenderer';

export interface IAboutTemplateProps {
  pageData: TPageDefinition;
}

export const AboutTemplate = ({ pageData }: IAboutTemplateProps) => (
  <ListRenderer
    items={pageData.modules}
    getId={({ item }) => item._key}
    render={({ item }) => <ModuleRenderer module={item} />}
  />
);
