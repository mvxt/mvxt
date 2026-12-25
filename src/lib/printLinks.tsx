import AppLink from '@/components/AppLink';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';

function linkLabel(key: string) {
  return key.replace(/\b\w/g, (letter) => letter.toUpperCase());
}

/**
 * Returns rendering of FontAwesome dictionaries of links
 * @param {object} links 
 */
export default function printLinks(links: Object) {
  return Object.keys(links).map(function(key) {
    const label = linkLabel(key);
    return (
      <AppLink
        key={key}
        className="footer-social"
        href={links[key].url}
        iconOnly
        aria-label={`${label} (opens in a new tab)`}
      >
        <FontAwesomeIcon icon={links[key].icon} size='lg' aria-hidden="true" />
      </AppLink>
    );
  })
}
