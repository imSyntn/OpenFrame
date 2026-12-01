import "@testing-library/jest-dom/vitest";
import { cleanup } from "@testing-library/react";
import { afterEach, vi } from "vitest";

afterEach(() => {
  cleanup();
});

class ResizeObserverMock {
  observe() {}
  unobserve() {}
  disconnect() {}
}

Object.defineProperty(document, "elementFromPoint", {
  configurable: true,
  value: vi.fn(() => null),
});

globalThis.ResizeObserver = ResizeObserverMock;

vi.mock("react-responsive-masonry", () => ({
  default: ({ children }: { children: React.ReactNode }) => children,
  ResponsiveMasonry: ({ children }: { children: React.ReactNode }) => children,
}));

vi.mock("@sentry/nextjs", () => ({
  init: vi.fn(),
  captureException: vi.fn(),
  captureMessage: vi.fn(),
  captureEvent: vi.fn(),
  setUser: vi.fn(),
  setTag: vi.fn(),
  setTags: vi.fn(),
  setContext: vi.fn(),
  setExtra: vi.fn(),
  addBreadcrumb: vi.fn(),
  flush: vi.fn().mockResolvedValue(true),
  startSpan: vi.fn((_options, callback) => callback()),
  withScope: vi.fn((callback) =>
    callback({
      setTag: vi.fn(),
      setExtra: vi.fn(),
      setContext: vi.fn(),
      setUser: vi.fn(),
    }),
  ),
}));
