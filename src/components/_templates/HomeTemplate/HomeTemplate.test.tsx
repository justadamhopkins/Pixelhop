import { HOME_PAGE } from '@features/page/definitions/home';
import { createFeaturedWorkModule } from '@features/page/definitions/home/modules/featured-work';
import { createHeroModule } from '@features/page/definitions/home/modules/hero';
import { createHowWeWorkModule } from '@features/page/definitions/home/modules/how-we-work';
import { render, screen } from '@testing-library/react';

import { HomeTemplate } from './HomeTemplate';

describe('HomeTemplate', () => {
  it('renders the hero h1 with its highlight', () => {
    render(<HomeTemplate pageData={HOME_PAGE} />);

    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(
      'Your first proper website. Built right.',
    );
  });

  it('renders the contact section with id "contact" and a mailto link', () => {
    const { container } = render(<HomeTemplate pageData={HOME_PAGE} />);

    expect(container.querySelector('section#contact')).not.toBeNull();
    expect(
      screen.getByRole('link', { name: 'hello@pixelhop.example' }),
    ).toHaveAttribute('href', 'mailto:hello@pixelhop.example');
  });

  it('omits the highlight when none is given', () => {
    const hero = { ...createHeroModule(), highlight: undefined };

    render(<HomeTemplate pageData={{ modules: [hero] }} />);

    expect(screen.getByRole('heading', { level: 1 }).textContent).toBe(
      'Your first proper website.',
    );
  });

  it('omits the secondary hero action when none is given', () => {
    const hero = { ...createHeroModule(), secondaryAction: undefined };

    render(<HomeTemplate pageData={{ modules: [hero] }} />);

    expect(screen.queryByRole('link', { name: 'See our work' })).toBeNull();
    expect(
      screen.getByRole('link', { name: /Start your project/ }),
    ).toBeInTheDocument();
  });

  it('renders the why, how and testimonials headings', () => {
    render(<HomeTemplate pageData={HOME_PAGE} />);

    expect(
      screen.getAllByRole('heading', { level: 2 }).map(h => h.textContent),
    ).toEqual(
      expect.arrayContaining([
        "Four ways we're different",
        'Four steps to launch',
        'What clients say',
      ]),
    );
  });

  it('renders four reasons and four steps', () => {
    render(<HomeTemplate pageData={HOME_PAGE} />);

    for (const name of [
      'AI-native',
      'Fast turnaround',
      'Direct to the team',
      'Attention to detail',
      'Chat',
      'Design',
      'Build',
      'Launch',
    ]) {
      expect(
        screen.getByRole('heading', { level: 3, name }),
      ).toBeInTheDocument();
    }
  });

  it('omits the how-we-work note when none is given', () => {
    render(
      <HomeTemplate
        pageData={{
          modules: [{ ...createHowWeWorkModule(), note: undefined }],
        }}
      />,
    );

    expect(screen.queryByText(/Fast turnaround: chat to launch/)).toBeNull();
  });

  it('renders all seven sections with one h1', () => {
    render(<HomeTemplate pageData={HOME_PAGE} />);

    expect(screen.getAllByRole('heading', { level: 1 })).toHaveLength(1);
    expect(screen.getAllByRole('heading', { level: 2 })).toHaveLength(6);
  });

  it('links each service card and the project card', () => {
    render(<HomeTemplate pageData={HOME_PAGE} />);

    expect(
      screen.getByRole('link', { name: /Website design.*Learn more/s }),
    ).toHaveAttribute('href', '/services');
    expect(screen.getByRole('link', { name: /Speech Hoppy/ })).toHaveAttribute(
      'href',
      '/work',
    );
  });

  it('treats the project screenshot as decorative inside the card link', () => {
    render(<HomeTemplate pageData={HOME_PAGE} />);

    const projectLink = screen.getByRole('link', { name: /Speech Hoppy/ });

    expect(projectLink).not.toHaveAccessibleName(/screenshot/i);
    expect(projectLink.querySelector('img')).toHaveAttribute('alt', '');
  });

  it('omits project meta and sticker when absent', () => {
    const base = createFeaturedWorkModule();

    render(
      <HomeTemplate
        pageData={{
          modules: [
            {
              ...base,
              projects: [
                { ...base.projects[0], sticker: undefined, meta: undefined },
              ],
            },
          ],
        }}
      />,
    );

    expect(screen.queryByText('Launching soon')).toBeNull();
    expect(screen.queryByText(/^Launch:/)).toBeNull();
  });

  it('passes unoptimized to svg project images only', () => {
    const base = createFeaturedWorkModule();
    const [project] = base.projects;

    const { container } = render(
      <HomeTemplate
        pageData={{
          modules: [
            {
              ...base,
              projects: [
                { ...project, slug: 'svg' },
                {
                  ...project,
                  slug: 'png',
                  image: {
                    ...project.image,
                    src: '/images/shot.png',
                  },
                },
              ],
            },
          ],
        }}
      />,
    );
    const [svgImage, pngImage] = container.querySelectorAll('img');

    expect(svgImage).toHaveAttribute('src', '/images/placeholder.svg');
    expect(pngImage.getAttribute('src')).toContain('/_next/image');
  });
});
