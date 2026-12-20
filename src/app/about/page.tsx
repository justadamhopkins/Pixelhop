import { ABOUT_PAGE } from '@features/page/definitions/about';
import { createAboutPage } from '@features/seo/builders/aboutPage';
import { buildPageMetadata } from '@helpers/metadata';
import { AboutTemplate } from '@templates/AboutTemplate';
import { JsonLd } from '@utilities/JsonLd';

const TITLE = 'About our Buckinghamshire design studio';
const DESCRIPTION =
  'Pixelhop is an AI-native digital design studio in Buckinghamshire building websites and applications. You work directly with the person doing the work.';

export const metadata = buildPageMetadata({
  title: TITLE,
  description: DESCRIPTION,
  path: '/about',
});

const AboutPage = () => (
  <>
    <JsonLd data={createAboutPage({ name: TITLE, description: DESCRIPTION })} />
    <AboutTemplate pageData={ABOUT_PAGE} />
  </>
);

export default AboutPage;
