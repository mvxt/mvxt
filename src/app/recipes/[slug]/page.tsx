import { notFound } from 'next/navigation';

import { BackToRecipesTextLink } from '@/components/BackToRecipesButton';
import RecipeDetail from '@/components/RecipeDetail';
import { getRecipe, recipes } from '@/lib/recipes';

export function generateStaticParams() {
  return recipes.map((recipe) => ({ slug: recipe.slug }));
}

export default async function RecipePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const recipe = getRecipe(slug);

  if (!recipe) {
    notFound();
  }

  return (
    <>
      <BackToRecipesTextLink />
      <h2 className="text-base/7 font-sans font-medium text-xl">{recipe.title}</h2>
      {recipe.subtitle ? <p>{recipe.subtitle}</p> : null}
      <RecipeDetail recipe={recipe} />
      <BackToRecipesTextLink />
    </>
  );
}
