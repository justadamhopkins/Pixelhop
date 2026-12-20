import { ABOUT_PAGE } from '@features/page/definitions/about';
import { buildPageMetadata } from '@helpers/metadata';
import { AboutTemplate } from '@templates/AboutTemplate';

export const metadata = buildPageMetadata({
  title: 'About our Buckinghamshire design studio',
  description:
    'Pixelhop is an AI-native digital design studio in Buckinghamshire building websites and applications. You work directly with the person doing the work.',
  path: '/about',
});

const AboutPage = () => <AboutTemplate pageData={ABOUT_PAGE} />;

export default AboutPage;
