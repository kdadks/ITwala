/**
 * @jest-environment jsdom
 */
import React from 'react';
import { act } from 'react';
import { createRoot } from 'react-dom/client';
import { useUserCountry } from '../../src/hooks/useUserCountry';

// Enable React 18 act environment
(globalThis as any).IS_REACT_ACT_ENVIRONMENT = true;

const mockGetCountryFromCookie = jest.fn();
const mockHasCountryCookie = jest.fn();
const mockSetCountryInCookie = jest.fn();
const mockDetectCountryFromIP = jest.fn();

jest.mock('../../src/utils/countryDetection', () => {
  const actual = jest.requireActual('../../src/utils/countryDetection');
  return {
    ...actual,
    getCountryFromCookie: (...args: any[]) => mockGetCountryFromCookie(...args),
    hasCountryCookie: (...args: any[]) => mockHasCountryCookie(...args),
    setCountryInCookie: (...args: any[]) => mockSetCountryInCookie(...args),
    detectCountryFromIP: (...args: any[]) => mockDetectCountryFromIP(...args),
  };
});

describe('useUserCountry', () => {
  let container: HTMLDivElement;

  beforeEach(() => {
    container = document.createElement('div');
    document.body.appendChild(container);
    mockHasCountryCookie.mockReturnValue(false);
    mockGetCountryFromCookie.mockReturnValue('IN');
    mockDetectCountryFromIP.mockResolvedValue(null);
  });

  afterEach(() => {
    container.remove();
    jest.clearAllMocks();
  });

  function renderHook<T>(fn: () => T): { result: { current: T }; unmount: () => void } {
    let result: { current: T };

    const TestComponent = () => {
      result = { current: fn() };
      return null;
    };

    const root = createRoot(container);
    act(() => {
      root.render(<TestComponent />);
    });

    return {
      get result() {
        return result!;
      },
      unmount: () => {
        act(() => {
          root.unmount();
        });
      },
    };
  }

  it('uses detected initialCountry when server positively detected it and no cookie exists', () => {
    mockHasCountryCookie.mockReturnValue(false);
    const { result } = renderHook(() => useUserCountry('US', true));
    expect(result.current.userCountry).toBe('US');
    expect(mockSetCountryInCookie).toHaveBeenCalledWith('US');
    expect(mockDetectCountryFromIP).not.toHaveBeenCalled();
  });

  it('reads cookie when cookie is set', () => {
    mockHasCountryCookie.mockReturnValue(true);
    mockGetCountryFromCookie.mockReturnValue('EU');
    const { result } = renderHook(() => useUserCountry());
    expect(result.current.userCountry).toBe('EU');
    expect(mockDetectCountryFromIP).not.toHaveBeenCalled();
  });

  it('defaults to IN when neither initialCountry nor cookie available', () => {
    mockHasCountryCookie.mockReturnValue(false);
    mockGetCountryFromCookie.mockReturnValue('IN');
    const { result } = renderHook(() => useUserCountry());
    expect(result.current.userCountry).toBe('IN');
  });

  it('detects country via IP and saves cookie when no cookie and server did not detect', async () => {
    mockHasCountryCookie.mockReturnValue(false);
    mockDetectCountryFromIP.mockResolvedValue('EU');

    let hookResult!: ReturnType<typeof renderHook<ReturnType<typeof useUserCountry>>>;
    await act(async () => {
      hookResult = renderHook(() => useUserCountry('IN', false));
      await Promise.resolve();
    });

    expect(mockDetectCountryFromIP).toHaveBeenCalledTimes(1);
    expect(mockSetCountryInCookie).toHaveBeenCalledWith('EU');
    expect(hookResult.result.current.userCountry).toBe('EU');
    hookResult.unmount();
  });

  it('updates when cookie changes and no detected initialCountry', () => {
    mockHasCountryCookie.mockReturnValue(true);
    mockGetCountryFromCookie.mockReturnValue('IN');
    const { result, unmount } = renderHook(() => useUserCountry());
    expect(result.current.userCountry).toBe('IN');

    mockGetCountryFromCookie.mockReturnValue('EU');
    unmount();

    const { result: result2 } = renderHook(() => useUserCountry());
    expect(result2.current.userCountry).toBe('EU');
  });
});
