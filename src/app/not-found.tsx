import { NotFoundHero } from '@features/errors/components/NotFoundHero';
import { NOT_FOUND } from '@features/errors/definitions/notFound';
import { type Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Page not found | Pixelhop',
};

const NotFoundPage = () => <NotFoundHero page={NOT_FOUND} />;

export default NotFoundPage;
