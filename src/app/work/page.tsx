import { WORK_PAGE } from '@features/page/definitions/work';
import { WorkTemplate } from '@templates/WorkTemplate';
import { type Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Work | Pixelhop',
  description:
    'Projects we have designed and built for clients launching something new, rebranding or replacing something dated.',
};

const WorkPage = () => <WorkTemplate pageData={WORK_PAGE} />;

export default WorkPage;
