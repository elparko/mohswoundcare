import { fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { AppRoutes } from './App';
import SOURCES from './content/sources';

const PAGES = [
  ['/', /caring for your wound at home/i],
  ['/first-48-hours', /the first 48 hours/i],
  ['/stitches', /caring for stitches/i],
  ['/tape-strips', /caring for tape strips/i],
  ['/staples', /caring for staples/i],
  ['/skin-graft', /caring for a skin graft/i],
  ['/open-wound', /caring for a wound left open/i],
  ['/warning-signs', /warning signs and infection/i],
  ['/pain', /pain after mohs surgery/i],
  ['/scars-and-sun', /scars, sun, and skin checks/i],
  ['/daily-life', /daily life while you heal/i],
  ['/resources', /resources/i],
  ['/about', /about this site/i],
];

beforeAll(() => {
  window.scrollTo = () => {};
  Element.prototype.scrollIntoView = () => {};
});

function renderAt(path) {
  return render(
    <MemoryRouter initialEntries={[path]}>
      <AppRoutes />
    </MemoryRouter>,
  );
}

test.each(PAGES)('%s renders its heading', (path, heading) => {
  renderAt(path);
  expect(screen.getByRole('heading', { level: 1, name: heading })).toBeInTheDocument();
});

test.each(PAGES.filter(([path]) => path !== '/about'))('%s numbers every citation and lists it', (path) => {
  const { container } = renderAt(path);
  const listed = [...container.querySelectorAll('.sources li')].map((li) => li.id.replace('src-', ''));
  const cited = [...container.querySelectorAll('.cite a')].map((a) => a.getAttribute('href').replace('#src-', ''));
  expect(listed.length).toBeGreaterThan(0);
  expect(new Set(cited)).toEqual(new Set(listed));
  const firstUse = cited.filter((id, i) => cited.indexOf(id) === i);
  expect(firstUse).toEqual(listed);
});

test.each([
  ['/second-intention', /caring for a wound left open/i],
  ['/steri-strips', /caring for tape strips/i],
  ['/non-steri-strip', /caring for stitches/i],
  ['/staple-care', /caring for staples/i],
  ['/infection-info', /warning signs and infection/i],
  ['/pain-management', /pain after mohs surgery/i],
  ['/general-info', /daily life while you heal/i],
  ['/further-reading', /resources/i],
])('old link %s redirects', (path, heading) => {
  renderAt(path);
  expect(screen.getByRole('heading', { level: 1, name: heading })).toBeInTheDocument();
});

test('every source has a citation and an https link', () => {
  for (const [id, source] of Object.entries(SOURCES)) {
    expect(source.cite.length).toBeGreaterThan(10);
    expect(source.url).toMatch(/^https:\/\//);
    expect(id).toMatch(/^[a-z0-9-]+$/);
  }
});

test('every source in the list is cited on some page', () => {
  const cited = new Set();
  for (const [path] of PAGES) {
    const { container, unmount } = renderAt(path);
    container.querySelectorAll('.sources li').forEach((li) => cited.add(li.id.replace('src-', '')));
    unmount();
  }
  expect([...cited].sort()).toEqual(Object.keys(SOURCES).sort());
});

test('text size control switches document text size', () => {
  renderAt('/');
  const largeBtn = screen.getByRole('button', { name: /^large text size$/i });
  fireEvent.click(largeBtn);
  expect(document.documentElement.dataset.text).toBe('large');
  expect(largeBtn).toHaveAttribute('aria-pressed', 'true');
  fireEvent.click(screen.getByRole('button', { name: /^normal text size$/i }));
  expect(document.documentElement.dataset.text).toBe('normal');
});

test('supply checklist lets patients check off items', () => {
  renderAt('/stitches');
  expect(screen.getByText(/0 of 6 ready/i)).toBeInTheDocument();
  const paperTape = screen.getByLabelText(/paper tape/i);
  fireEvent.click(paperTape);
  expect(paperTape).toBeChecked();
  expect(screen.getByText(/1 of 6 ready/i)).toBeInTheDocument();
  fireEvent.click(screen.getByRole('button', { name: /clear checks/i }));
  expect(screen.getByText(/0 of 6 ready/i)).toBeInTheDocument();
});

test('20-minute bleeding timer starts, pauses, and resets', () => {
  renderAt('/first-48-hours');
  expect(screen.getByText('20:00')).toBeInTheDocument();
  fireEvent.click(screen.getByRole('button', { name: /start 20-minute timer/i }));
  expect(screen.getByRole('button', { name: /pause timer/i })).toBeInTheDocument();
  fireEvent.click(screen.getByRole('button', { name: /start over/i }));
  expect(screen.getByRole('button', { name: /start 20-minute timer/i })).toBeInTheDocument();
});

test('trailing-slash URLs mark active nav and wound switcher links', () => {
  renderAt('/stitches/');
  const switcher = screen.getByRole('navigation', { name: /switch wound type/i });
  const stitchesLink = switcher.querySelector('a[href="/stitches"]');
  expect(stitchesLink).toHaveAttribute('aria-current', 'page');

  const { unmount } = renderAt('/first-48-hours/');
  const mainNav = screen.getAllByRole('navigation', { name: /^main$/i }).at(-1);
  const firstDaysLink = mainNav.querySelector('a[href="/first-48-hours"]');
  expect(firstDaysLink).toHaveAttribute('aria-current', 'page');
  unmount();
});

test('mobile menu opens, closes on click, returns focus on Escape, and closes on outside click', () => {
  renderAt('/');
  const menuBtn = screen.getByRole('button', { name: /^menu$/i });
  expect(menuBtn).toHaveAttribute('aria-expanded', 'false');
  fireEvent.click(menuBtn);
  expect(menuBtn).toHaveAttribute('aria-expanded', 'true');
  fireEvent.keyDown(window, { key: 'Escape' });
  expect(menuBtn).toHaveAttribute('aria-expanded', 'false');
  expect(menuBtn).toHaveFocus();

  fireEvent.click(menuBtn);
  expect(menuBtn).toHaveAttribute('aria-expanded', 'true');
  fireEvent.pointerDown(document.body);
  expect(menuBtn).toHaveAttribute('aria-expanded', 'false');
});

test('on-page table of contents toggle switches aria-expanded', () => {
  renderAt('/stitches');
  const tocBtn = screen.getByRole('button', { name: /jump to a section/i });
  expect(tocBtn).toHaveAttribute('aria-expanded', 'false');
  fireEvent.click(tocBtn);
  expect(tocBtn).toHaveAttribute('aria-expanded', 'true');
});

test('diagrams render with unique SVG gradient IDs on Home and interior pages', () => {
  const routes = ['/', '/first-48-hours', '/stitches', '/staples', '/open-wound', '/warning-signs', '/scars-and-sun'];
  for (const route of routes) {
    const { container, unmount } = renderAt(route);
    const ids = [...container.querySelectorAll('svg [id]')].map((el) => el.getAttribute('id'));
    expect(new Set(ids).size).toBe(ids.length);
    unmount();
  }
});

test('clinical routine diagrams avoid conflicting step numbers above numbered checklists', () => {
  for (const route of ['/first-48-hours', '/stitches', '/staples', '/open-wound']) {
    const { container, unmount } = renderAt(route);
    const titles = [...container.querySelectorAll('.diagram-step-title')].map((el) => el.textContent.trim());
    expect(titles.length).toBeGreaterThan(0);
    for (const title of titles) {
      expect(title).not.toMatch(/^\d+\./);
    }
    unmount();
  }
});
