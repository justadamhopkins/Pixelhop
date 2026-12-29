import { type Metadata } from 'next';

import { NotFoundHero } from '@features/errors/components/NotFoundHero';
import { NOT_FOUND } from '@features/errors/definitions/notFound';

export const metadata: Metadata = {
  title: 'Page not found',
};

const NotFoundPage = () => <NotFoundHero page={NOT_FOUND} />;

export default NotFoundPage;
