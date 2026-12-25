'use client'

import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faArrowLeft } from '@fortawesome/free-solid-svg-icons';

import AppLink from '@/components/AppLink';

export function BackToRecipesTextLink() {
  return (
    <p className="recipe-back">
      <AppLink
        href="/recipes/"
        className="recipe-back-link inline-flex items-center gap-2"
      >
        <FontAwesomeIcon icon={faArrowLeft} aria-hidden="true" />
        Back to All Recipes
      </AppLink>
    </p>
  );
}
