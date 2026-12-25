'use client'

import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faArrowLeft } from '@fortawesome/free-solid-svg-icons';

import AppLink from '@/components/AppLink';

export default function BackToRecipesButton() {
  return (
    <p className="recipe-back">
      <AppLink
        href="/recipes/"
        className="recipe-back-button inline-flex items-center gap-2 rounded-lg bg-primary py-1.5 px-3 text-sm/6 font-semibold text-white no-underline shadow-inner shadow-white/10 hover:bg-red-800 hover:text-white focus:outline-none"
      >
        <FontAwesomeIcon icon={faArrowLeft} aria-hidden="true" />
        Back to All Recipes
      </AppLink>
    </p>
  );
}
