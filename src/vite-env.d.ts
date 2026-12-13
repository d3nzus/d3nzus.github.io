/// <reference types="vite/client" />

declare module "public-raw:*" {
  const content: string;
  export default content;
}
