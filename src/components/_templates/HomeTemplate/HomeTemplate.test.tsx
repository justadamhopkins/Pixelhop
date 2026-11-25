import { HOME_PAGE } from '@features/page/definitions/home';
import { createHeroModule } from '@features/page/definitions/home/modules/hero';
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
});
