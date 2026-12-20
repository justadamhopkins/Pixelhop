import { WORK_PAGE } from '@features/page/definitions/work';
import { buildPageMetadata } from '@helpers/metadata';
import { WorkTemplate } from '@templates/WorkTemplate';

export const metadata = buildPageMetadata({
  title: 'Our work',
  description:
    'Websites and applications we have designed and built for clients launching something new, rebranding or replacing something dated.',
  path: '/work',
});

const WorkPage = () => <WorkTemplate pageData={WORK_PAGE} />;

export default WorkPage;
