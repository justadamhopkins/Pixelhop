import { HOME_PAGE } from '@features/page/definitions/home';
import { createOrganization } from '@features/seo/builders/organization';
import { createWebsite } from '@features/seo/builders/website';
import { HomeTemplate } from '@templates/HomeTemplate';
import { JsonLd } from '@utilities/JsonLd';

const HomePage = () => (
  <>
    <JsonLd
      data={{
        '@context': 'https://schema.org',
        '@graph': [createOrganization(), createWebsite()],
      }}
    />
    <HomeTemplate pageData={HOME_PAGE} />
  </>
);

export default HomePage;
