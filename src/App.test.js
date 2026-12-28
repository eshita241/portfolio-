import { fireEvent, render, screen, within } from '@testing-library/react';
import { mockAllIsIntersecting } from 'react-intersection-observer/test-utils';
import App from './App';

test('shows the current profile, experience, and featured projects', () => {
  render(<App />);
  mockAllIsIntersecting(true);

  expect(screen.getByRole('heading', { name: 'Eshita Chokhani' })).toBeInTheDocument();
  expect(screen.getByText(/making complicated workflows simpler/)).toBeInTheDocument();
  fireEvent.click(screen.getByRole('button', { name: 'Education' }));
  expect(screen.getByText(/Vellore Institute of Technology, Vellore/)).toBeInTheDocument();
  expect(screen.getByText(/B\.Tech in Information Technology.*2026/)).toBeInTheDocument();

  const experience = screen.getByRole('region', { name: 'Experience' });
  const navigation = screen.getByRole('navigation', { name: 'Main navigation' });
  const menuToggle = within(navigation).getByRole('button', { name: 'Open navigation' });
  expect(menuToggle).toHaveAttribute('aria-expanded', 'false');
  fireEvent.click(menuToggle);
  expect(menuToggle).toHaveAttribute('aria-expanded', 'true');
  fireEvent.click(within(navigation).getByRole('list'));
  expect(menuToggle).toHaveAttribute('aria-expanded', 'true');
  fireEvent.click(screen.getByRole('heading', { name: 'Eshita Chokhani' }));
  expect(menuToggle).toHaveAttribute('aria-expanded', 'false');
  fireEvent.click(menuToggle);
  const experienceLink = within(navigation).getByRole('link', { name: 'Experience' });
  expect(experienceLink).toHaveAttribute('href', `#${experience.id}`);
  fireEvent.keyDown(experienceLink, { key: 'Escape' });
  expect(menuToggle).toHaveAttribute('aria-expanded', 'false');
  expect(menuToggle).toHaveFocus();
  fireEvent.click(menuToggle);
  fireEvent.click(experienceLink);
  expect(menuToggle).toHaveAttribute('aria-expanded', 'false');
  const thermoFisher = within(experience).getByRole('heading', { name: 'Thermo Fisher Scientific' }).closest('article');
  expect(thermoFisher).toHaveTextContent('June 2026 – Present');
  expect(thermoFisher).toHaveTextContent('January 2026 – June 2026');
  expect(within(thermoFisher).getByRole('heading', { name: 'Software Development Engineer I (SDE I)' })).toBeInTheDocument();
  expect(within(thermoFisher).getByRole('heading', { name: 'Software Engineer Intern' })).toBeInTheDocument();
  expect(within(experience).getByRole('heading', { name: 'Samsung R&D Institute India (Samsung PRISM)' })).toBeInTheDocument();

  expect(screen.getByRole('link', { name: /RMFPL Production on GitHub/ })).toHaveAttribute('href', 'https://github.com/eshita241/rmfpl_prod');
  expect(screen.getByRole('link', { name: /Windows TCP Chat Server on GitHub/ })).toHaveAttribute('href', 'https://github.com/eshita241/chatApplication');
  expect(screen.getByRole('link', { name: /UniPool on Google Play/ })).toHaveAttribute('href', 'https://play.google.com/store/apps/details?id=com.carpoolitapp&hl=en_IN');
});
