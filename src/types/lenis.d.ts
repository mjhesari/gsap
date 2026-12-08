declare module "lenis" {
  interface LenisOptions {
    duration?: number;
    easing?: (t: number) => number;
    orientation?: "vertical" | "horizontal";
    gestureOrientation?: "vertical" | "horizontal";
    smoothWheel?: boolean;
    wheelMultiplier?: number;
    touchMultiplier?: number;
  }

  interface ScrollToOptions {
    offset?: number;
    duration?: number;
    easing?: (t: number) => number;
  }

  export default class Lenis {
    constructor(options?: LenisOptions);
    on(event: string, callback: () => void): void;
    raf(time: number): void;
    scrollTo(target: string | HTMLElement, options?: ScrollToOptions): void;
    destroy(): void;
  }
}
