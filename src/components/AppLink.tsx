'use client';

import { forwardRef, type AnchorHTMLAttributes, type ReactNode } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faArrowUpRightFromSquare } from '@fortawesome/free-solid-svg-icons';

import { isExternalHref } from '@/lib/externalHref';

type AppLinkProps = AnchorHTMLAttributes<HTMLAnchorElement> & {
  href: string;
  children?: ReactNode;
  /** Icon-only links open externally without an extra new-tab icon or badge. */
  iconOnly?: boolean;
};

const AppLink = forwardRef<HTMLAnchorElement, AppLinkProps>(function AppLink(
  { href, children, className, iconOnly = false, ...props },
  ref
) {
  const external = isExternalHref(href);
  const showNewTabMark = external && !iconOnly;

  return (
    <a
      ref={ref}
      href={href}
      className={className}
      {...props}
      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
    >
      {children}
      {showNewTabMark ? (
        <>
          <FontAwesomeIcon
            icon={faArrowUpRightFromSquare}
            className="external-link-icon"
            aria-hidden="true"
          />
          <span className="visually-hidden"> (opens in a new tab)</span>
        </>
      ) : null}
    </a>
  );
});

export default AppLink;
