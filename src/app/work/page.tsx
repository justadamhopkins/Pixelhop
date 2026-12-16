import { WORK_PAGE } from '@features/page/definitions/work';
import { buildPageMetadata } from '@helpers/metadata';
import { WorkTemplate } from '@templates/WorkTemplate';

export const metadata = buildPageMetadata({
  title: 'Work',
  description:
    'Websites for business owners launching their first site, rebranding, or replacing a dated one.',
  path: '/work',
});

const WorkPage = () => <WorkTemplate pageData={WORK_PAGE} />;

export default WorkPage;
