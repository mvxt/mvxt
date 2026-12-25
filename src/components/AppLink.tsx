'use client';

import { forwardRef, type AnchorHTMLAttributes, type ReactNode } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faArrowUpRightFromSquare } from '@fortawesome/free-solid-svg-icons';

import { isExternalHref } from '@/lib/externalHref';

type AppLinkProps = AnchorHTMLAttributes<HTMLAnchorElement> & {
  href: string;
  children?: ReactNode;
};

const AppLink = forwardRef<HTMLAnchorElement, AppLinkProps>(function AppLink(
  { href, children, className, ...props },
  ref
) {
  const external = isExternalHref(href);

  return (
    <a
      ref={ref}
      href={href}
      className={className}
      {...props}
      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
    >
      {children}
      {external ? (
        <>
          <FontAwesomeIcon
            icon={faArrowUpRightFromSquare}
            className="external-link-icon"
            aria-hidden="true"
          />
          <span className="sr-only"> (opens in a new tab)</span>
        </>
      ) : null}
    </a>
  );
});

export default AppLink;
