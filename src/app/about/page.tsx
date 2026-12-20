import { ABOUT_PAGE } from '@features/page/definitions/about';
import { AboutTemplate } from '@templates/AboutTemplate';
import { type Metadata } from 'next';

export const metadata: Metadata = {
  title: 'About | Pixelhop',
  description:
    'Pixelhop is an AI-native studio in Buckinghamshire building websites and applications. You work directly with the person doing the work.',
};

const AboutPage = () => <AboutTemplate pageData={ABOUT_PAGE} />;

export default AboutPage;
