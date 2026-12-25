import InstagramReelEmbed from '@/components/InstagramReelEmbed';
import type { Recipe, RecipeStep } from '@/lib/recipes';

type RecipeDetailProps = {
  recipe: Recipe;
};

function StepList({ steps, label }: { steps: RecipeStep[]; label: string }) {
  return (
    <ol className="list-decimal pl-8" aria-label={label}>
      {steps.map((step, index) => (
        <li key={`${index}-${step.text}`}>
          {step.text}
          {step.note ? (
            <ul className="recipe-notes list-disc">
              <li className="recipe-note"><b>Note</b>: {step.note}</li>
            </ul>
          ) : null}
        </li>
      ))}
    </ol>
  );
}

/** Yield, cook time, equipment, ingredients, and steps shown on a recipe page. */
export default function RecipeDetail({ recipe }: RecipeDetailProps) {
  return (
    <div className="recipe-detail">
      {recipe.instagramReelUrl ? (
        <InstagramReelEmbed permalink={recipe.instagramReelUrl} />
      ) : null}
      <p><b>Yield:</b> {recipe.yield}</p>
      <p><b>Cook time:</b> {recipe.cookTime}</p>

      <section>
        <h3>Equipment needed</h3>
        <ul className="list-disc pl-8">
          {recipe.equipment.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </section>

      <section>
        <h3>Ingredients</h3>
        {recipe.ingredientGroups.map((group) => (
          <div key={group.heading}>
            <h4>{group.heading}</h4>
            <ul className="list-disc pl-8">
              {group.items.map((ingredient) => (
                <li key={ingredient}>{ingredient}</li>
              ))}
            </ul>
          </div>
        ))}
      </section>

      <section>
        <h3>Instructions</h3>
        <StepList steps={recipe.steps} label="Instructions" />
      </section>

      <section>
        <h3>To serve</h3>
        <StepList steps={recipe.servingSteps} label="To serve" />
      </section>
    </div>
  );
}
