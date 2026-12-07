import { describe, expect, it, vi } from 'vitest';
import type Lenis from 'lenis';
import { setLenisInstance, startLenis, stopLenis } from '../src/utils/lenis';

describe('Lenis scroll helper', () => {
  it('safely handles calls when no instance is registered', () => {
    setLenisInstance(null);
    expect(() => stopLenis()).not.toThrow();
    expect(() => startLenis()).not.toThrow();
  });

  it('forwards stop and start calls to the active instance', () => {
    const mockLenis = {
      stop: vi.fn(),
      start: vi.fn(),
    } as unknown as Lenis;

    setLenisInstance(mockLenis);
    stopLenis();
    startLenis();

    expect(mockLenis.stop).toHaveBeenCalledTimes(1);
    expect(mockLenis.start).toHaveBeenCalledTimes(1);

    setLenisInstance(null);
  });
});
