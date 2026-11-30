import { WORK_PAGE } from '@features/page/definitions/work';
import { WorkTemplate } from '@templates/WorkTemplate';
import { type Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Work | Pixelhop',
  description:
    'Websites for business owners launching their first site, rebranding, or replacing a dated one.',
};

const WorkPage = () => <WorkTemplate pageData={WORK_PAGE} />;

export default WorkPage;
