import { HOME_PAGE } from '@features/page/definitions/home';
import { HomeTemplate } from '@templates/HomeTemplate';
import { type Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Pixelhop',
  description:
    'An AI-native studio helping small businesses launch and rebrand, working directly with you, no layers in between.',
};

const HomePage = () => <HomeTemplate pageData={HOME_PAGE} />;

export default HomePage;
