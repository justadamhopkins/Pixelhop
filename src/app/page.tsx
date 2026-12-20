import { HOME_PAGE } from '@features/page/definitions/home';
import { HomeTemplate } from '@templates/HomeTemplate';
import { type Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Pixelhop | Web design and development studio',
  description:
    'An AI-native studio that designs and builds websites and applications. You work directly with the person building yours.',
};

const HomePage = () => <HomeTemplate pageData={HOME_PAGE} />;

export default HomePage;
