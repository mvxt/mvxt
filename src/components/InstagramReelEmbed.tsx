'use client';

import { useEffect, useRef } from 'react';

const INSTAGRAM_EMBEDS_SRC = 'https://www.instagram.com/embed.js';

declare global {
  interface Window {
    instgrm?: {
      Embeds: {
        process: () => void;
      };
    };
  }
}

type InstagramReelEmbedProps = {
  permalink: string;
  /** Official oEmbed caption. Cards omit it so the Reel stays the card face. */
  captioned?: boolean;
  className?: string;
};

/** Official Instagram oEmbed blockquote for this Reel, without the script tag. */
function officialEmbedHtml(permalink: string, captioned: boolean): string {
  const embedUrl = `${permalink.replace(/\/?$/, '/')}?utm_source=ig_embed&utm_campaign=loading`;
  const captionedAttr = captioned ? ' data-instgrm-captioned' : '';
  return `<blockquote class="instagram-media"${captionedAttr} data-instgrm-permalink="${embedUrl}" data-instgrm-version="14" style="background:#FFF;border:0;border-radius:3px;box-shadow:0 0 1px 0 rgba(0,0,0,0.5),0 1px 10px 0 rgba(0,0,0,0.15);margin:1px;max-width:658px;min-width:326px;padding:0;width:99.375%;width:-webkit-calc(100% - 2px);width:calc(100% - 2px)"><div style="padding:16px;"><a href="${embedUrl}" style="background:#FFFFFF;line-height:0;padding:0 0;text-align:center;text-decoration:none;width:100%" target="_blank" rel="noopener noreferrer"><div style="display:flex;flex-direction:row;align-items:center;"><div style="background-color:#F4F4F4;border-radius:50%;flex-grow:0;height:40px;margin-right:14px;width:40px"></div><div style="display:flex;flex-direction:column;flex-grow:1;justify-content:center;"><div style="background-color:#F4F4F4;border-radius:4px;flex-grow:0;height:14px;margin-bottom:6px;width:100px"></div><div style="background-color:#F4F4F4;border-radius:4px;flex-grow:0;height:14px;width:60px"></div></div></div><div style="padding:19% 0"></div><div style="padding-top:8px"><div style="color:#3897f0;font-family:Arial,sans-serif;font-size:14px;font-style:normal;font-weight:550;line-height:18px">View this post on Instagram</div></div></a></div></blockquote>`;
}

function processInstagramEmbeds() {
  window.instgrm?.Embeds.process();
}

function loadInstagramEmbeds(): Promise<void> {
  if (window.instgrm?.Embeds) {
    return Promise.resolve();
  }

  const existing = document.querySelector<HTMLScriptElement>(
    `script[src="${INSTAGRAM_EMBEDS_SRC}"]`
  );

  if (existing) {
    return new Promise((resolve, reject) => {
      if (window.instgrm?.Embeds) {
        resolve();
        return;
      }
      existing.addEventListener('load', () => resolve(), { once: true });
      existing.addEventListener(
        'error',
        () => reject(new Error('Instagram embed script failed to load')),
        { once: true }
      );
    });
  }

  return new Promise((resolve, reject) => {
    const script = document.createElement('script');
    script.src = INSTAGRAM_EMBEDS_SRC;
    script.async = true;
    script.onload = () => resolve();
    script.onerror = () =>
      reject(new Error('Instagram embed script failed to load'));
    document.body.appendChild(script);
  });
}

/** Renders Instagram's official Reel embed and initializes it after mount. */
export default function InstagramReelEmbed({
  permalink,
  captioned = true,
  className = 'recipe-instagram',
}: InstagramReelEmbedProps) {
  const hostRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) {
      return;
    }

    host.innerHTML = officialEmbedHtml(permalink, captioned);
    let cancelled = false;

    loadInstagramEmbeds()
      .then(() => {
        if (!cancelled) {
          processInstagramEmbeds();
        }
      })
      .catch(() => {
        // The official blockquote already includes a fallback Instagram link.
      });

    return () => {
      cancelled = true;
    };
  }, [permalink, captioned]);

  return (
    <div
      ref={hostRef}
      className={className}
      aria-label="Instagram Reel"
    />
  );
}
