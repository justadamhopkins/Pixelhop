import { HOME_PAGE } from '@features/page/definitions/home';
import { createHeroModule } from '@features/page/definitions/home/modules/hero';
import { createHowWeWorkModule } from '@features/page/definitions/home/modules/how-we-work';
import { render, screen } from '@testing-library/react';

import { HomeTemplate } from './HomeTemplate';

describe('HomeTemplate', () => {
  it('renders the hero h1 with its highlight', () => {
    render(<HomeTemplate pageData={HOME_PAGE} />);

    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(
      'Your first proper website. Built fast.',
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
});
