import { ABOUT_PAGE } from '@features/page/definitions/about';
import { AboutTemplate } from '@templates/AboutTemplate';
import { type Metadata } from 'next';

export const metadata: Metadata = {
  title: 'About | Pixelhop',
  description: 'An AI-native web studio. You deal with whoever does the work.',
};

const AboutPage = () => <AboutTemplate pageData={ABOUT_PAGE} />;

export default AboutPage;
