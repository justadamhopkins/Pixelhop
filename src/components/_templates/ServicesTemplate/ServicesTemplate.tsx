import { ModuleRenderer } from '@features/page/ModuleRenderer';
import { type TPageDefinition } from '@features/page/types';
import { ListRenderer } from '@utilities/ListRenderer';

export interface IServicesTemplateProps {
  pageData: TPageDefinition;
}

export const ServicesTemplate = ({ pageData }: IServicesTemplateProps) => (
  <ListRenderer
    items={pageData.modules}
    getId={({ item }) => item._key}
    render={({ item }) => <ModuleRenderer module={item} />}
  />
);
