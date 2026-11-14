// Type declarations for Next.js files when running in a Vite/vanilla-React environment without the 'next' package installed.

declare module 'next' {
  export interface Metadata {
    metadataBase?: URL;
    title?: string | { default: string; template: string };
    description?: string | null;
    applicationName?: string | null;
    authors?: Array<{ name: string; url?: string }>;
    generator?: string | null;
    keywords?: string[] | null;
    referrer?: string | null;
    themeColor?: string | null;
    colorScheme?: string | null;
    viewport?: string | null;
    creator?: string | null;
    publisher?: string | null;
    robots?: any;
    icons?: any;
    openGraph?: any;
    twitter?: any;
    alternates?: any;
    [key: string]: any;
  }

  export namespace MetadataRoute {
    export type Robots = any;
    export type Sitemap = any;
  }
}

declare module 'next/server' {
  export class NextResponse extends Response {
    static json(data: any, init?: ResponseInit): NextResponse;
  }
}

declare module 'next/script' {
  import React from 'react';
  export interface ScriptProps extends React.ScriptHTMLAttributes<HTMLScriptElement> {
    strategy?: 'beforeInteractive' | 'afterInteractive' | 'lazyOnload' | 'worker';
    id?: string;
  }
  const Script: React.FC<ScriptProps>;
  export default Script;
}

declare module 'next/link' {
  import React from 'react';
  export interface LinkProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
    href: string;
    as?: string;
    replace?: boolean;
    scroll?: boolean;
    shallow?: boolean;
    passHref?: boolean;
    prefetch?: boolean;
  }
  const Link: React.FC<LinkProps>;
  export default Link;
}

declare module 'next/image' {
  import React from 'react';
  export interface ImageProps extends React.ImgHTMLAttributes<HTMLImageElement> {
    src: string;
    alt: string;
    width?: number;
    height?: number;
    fill?: boolean;
    sizes?: string;
    priority?: boolean;
    quality?: number;
  }
  const Image: React.FC<ImageProps>;
  export default Image;
}

declare module 'next/dynamic' {
  import React from 'react';
  export interface DynamicOptions {
    ssr?: boolean;
    loading?: () => React.ReactNode;
  }
  export default function dynamic<P = {}>(
    loader: () => Promise<React.ComponentType<P> | { default: React.ComponentType<P> }>,
    options?: DynamicOptions
  ): React.ComponentType<P>;
}
