import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { render, screen, within } from '@testing-library/react';
import Work from '../src/components/HomePage/Work';

function renderOn(date: Date) {
  vi.setSystemTime(date);
  render(<Work />);
  return screen.getAllByRole('listitem');
}

// Where a job's bar starts and how long it is, as % of the timeline
function getBar(job: HTMLElement) {
  return {
    start: parseFloat(job.style.getPropertyValue('--start')),
    length: parseFloat(job.style.getPropertyValue('--length')),
  };
}

describe('Work timeline', () => {
  beforeEach(() => {
    vi.useFakeTimers({ toFake: ['Date'] });
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it('lists each job with its company and dates, newest first', () => {
    const jobs = renderOn(new Date(2026, 5, 1));

    const expected = [
      ['Site Reliability Engineer', 'IAG, 2025 to present'],
      ['Software Engineer', 'Atlassian, 2023 to 2024'],
      ['Intern', 'Atlassian, 2021 to 2022'],
    ];
    expect(jobs).toHaveLength(expected.length);
    expected.forEach(([role, companyAndDates], index) => {
      const job = within(jobs[index]);
      expect(job.getByRole('heading', { name: role })).toBeInTheDocument();
      expect(job.getByText(companyAndDates)).toBeInTheDocument();
    });
  });

  it('shows a column for every year up to the current one', () => {
    renderOn(new Date(2028, 0, 1));

    const years = screen.getAllByText(/^\d{4}$/).map((el) => el.textContent);
    expect(years).toEqual([
      '2021',
      '2022',
      '2023',
      '2024',
      '2025',
      '2026',
      '2027',
      '2028',
    ]);
  });

  it('lines past jobs up with their years', () => {
    // 8 columns, so each year is 12.5% wide
    const [, engineer, intern] = renderOn(new Date(2028, 5, 1));

    expect(getBar(intern)).toEqual({ start: 0, length: 25 });
    expect(getBar(engineer)).toEqual({ start: 25, length: 25 });
  });

  it('ends the current job at today, not at the end of the year', () => {
    // Halfway through 2028: 3.5 of 8 years since the start of 2025
    const [current] = renderOn(new Date(2028, 6, 2));

    expect(getBar(current).start).toBe(50);
    expect(getBar(current).length).toBeCloseTo((3.5 / 8) * 100, 1);
  });

  it('marks "now" on the current job only', () => {
    const [current] = renderOn(new Date(2026, 5, 1));

    // getBy fails if there is more than one marker
    expect(current).toContainElement(screen.getByTestId('now-marker'));
  });
});
