import { ABOUT_PAGE } from '@features/page/definitions/about';
import { buildPageMetadata } from '@helpers/metadata';
import { AboutTemplate } from '@templates/AboutTemplate';

export const metadata = buildPageMetadata({
  title: 'About',
  description: 'An AI-native web studio. You deal with whoever does the work.',
  path: '/about',
});

const AboutPage = () => <AboutTemplate pageData={ABOUT_PAGE} />;

export default AboutPage;
