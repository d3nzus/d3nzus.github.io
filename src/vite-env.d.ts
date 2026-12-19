/// <reference types="vite/client" />

declare module "three";

declare module "vanta/src/vanta.net.js" {
  export default function NET(options: {
    el: HTMLElement;
    THREE: typeof import("./lib/netThree");
    backgroundAlpha: number;
    backgroundColor: number;
    color: number;
    gyroControls: boolean;
    maxDistance: number;
    minHeight: number;
    minWidth: number;
    mouseControls: boolean;
    points: number;
    scale: number;
    scaleMobile: number;
    showDots: boolean;
    spacing: number;
    touchControls: boolean;
  }): { destroy(): void };
}

declare module "public-raw:*" {
  const content: string;
  export default content;
}
