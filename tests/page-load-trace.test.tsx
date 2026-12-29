import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { render, screen, within } from '@testing-library/react';

const NAVIGATION = {
  requestStart: 20,
  responseStart: 60,
};

function mockNavigation(entries: object[]) {
  vi.spyOn(performance, 'getEntriesByType').mockReturnValue(
    entries as PerformanceEntryList
  );
}

// Reports a first paint at the given time as soon as it is observed
function mockFirstPaint(startTime: number) {
  vi.stubGlobal(
    'PerformanceObserver',
    class {
      static supportedEntryTypes = ['paint'];
      callback: (list: object) => void;
      constructor(callback: (list: object) => void) {
        this.callback = callback;
      }
      observe() {
        this.callback({ getEntriesByName: () => [{ startTime }] });
      }
      disconnect() {}
    }
  );
}

// Tab visibility and script timing are read when the module loads, so load it fresh each time
async function renderHeader({ hidden = false } = {}) {
  vi.spyOn(document, 'hidden', 'get').mockReturnValue(hidden);
  vi.resetModules();
  const now = vi.spyOn(performance, 'now').mockReturnValue(150);
  const { default: Header } = await import('../src/components/HomePage/Header');
  now.mockRestore();
  render(<Header />);
  return within(screen.getByRole('region', { name: 'Your visit, traced' }));
}

describe('Page load trace', () => {
  beforeEach(() => {
    mockNavigation([NAVIGATION]);
    mockFirstPaint(200);
  });

  afterEach(() => {
    vi.restoreAllMocks();
    vi.unstubAllGlobals();
  });

  it('shows how long each step of the visit took', async () => {
    const trace = await renderHeader();

    expect(await trace.findByText('200 ms')).toBeInTheDocument();
    const steps = trace.getAllByRole('listitem');
    const expected = [
      ['Connect', '20 ms', '0%', '10%'],
      ['Server response', '40 ms', '10%', '20%'],
      ['Load scripts', '90 ms', '30%', '45%'],
      ['First paint', '50 ms', '75%', '25%'],
    ];
    expect(steps).toHaveLength(expected.length);
    expected.forEach(([name, duration, marginLeft, width], index) => {
      const step = within(steps[index]);
      expect(step.getByText(name)).toBeInTheDocument();
      expect(step.getByText(duration)).toBeInTheDocument();
      expect(step.getByTestId('trace-bar')).toHaveStyle({ marginLeft, width });
    });
  });

  it('shows no numbers when the browser has no timing', async () => {
    mockNavigation([]);
    mockFirstPaint(200);
    const trace = await renderHeader();

    expect(trace.getAllByText('–')).toHaveLength(5);
    expect(trace.queryByTestId('trace-bar')).not.toBeInTheDocument();
  });

  it('sums the visit up in one line for small screens', async () => {
    await renderHeader();

    expect(await screen.findByText('Loaded in 200 ms')).toBeInTheDocument();
  });

  it('leaves out first paint when the page opened in a background tab', async () => {
    const trace = await renderHeader({ hidden: true });

    expect(await trace.findByText('150 ms')).toBeInTheDocument();
    expect(trace.queryByText('First paint')).not.toBeInTheDocument();
    expect(screen.queryByText(/^Loaded in/)).not.toBeInTheDocument();
  });
});
