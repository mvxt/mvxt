export type RecipeStep = {
  text: string;
  bold?: string;
  note?: string;
};

export type RecipeIngredient = string | {
  text: string;
  footnotes?: number[];
};

export type RecipeIngredientGroup = {
  heading: string;
  items: RecipeIngredient[];
};

export const recipeProteins = [
  'beef',
  'lamb',
  'chicken',
  'pork',
  'seafood',
  'vegetarian',
  'vegan',
] as const;

export const recipeCourses = [
  'shareable',
  'soup',
  'entree',
  'dessert',
  'beverage',
  'alcohol',
] as const;

export const recipeDiets = [
  'dairy-free',
  'gluten-free',
  'nut-free',
  'coconut-free',
  'low-fodmap',
] as const;

export type RecipeProtein = (typeof recipeProteins)[number];
export type RecipeCourse = (typeof recipeCourses)[number];
export type RecipeDiet = (typeof recipeDiets)[number];

export type RecipeFilters = {
  protein: RecipeProtein[];
  course: RecipeCourse[];
  diet: RecipeDiet[];
};

export type Recipe = {
  slug: string;
  title: string;
  subtitle?: string;
  thumb: string;
  instagramReelUrl?: string;
  yield: string;
  cookTime: string;
  equipment: string[];
  ingredientGroups: RecipeIngredientGroup[];
  steps: RecipeStep[];
  servingSteps: RecipeStep[];
  footnotes?: string[];
  protein: RecipeProtein[];
  course: RecipeCourse[];
  diet: RecipeDiet[];
};

/** One recipe for now. Add later entries to this list. */
export const recipes: Recipe[] = [
  {
    slug: 'birria-french-onion-soup',
    title: 'Birria French Onion Soup',
    protein: ['beef'],
    course: ['soup'],
    diet: ['nut-free', 'coconut-free'],
    thumb: '/img/birria-french-onion-soup.gif',
    instagramReelUrl: 'https://www.instagram.com/reel/DhXO2aYCzJ-/',
    yield: '6 servings',
    cookTime: '~2 hours, with a ~30-minute break in the middle',
    equipment: [
      'Dutch oven (for the onions + soup)',
      'Instant Pot (for the birria)',
      'Blender or immersion blender (for the birria)',
      'Stovetop',
      'Oven/toaster oven with a broiler',
      'French onion bowls',
    ],
    ingredientGroups: [
      {
        heading: 'For the birria',
        items: [
          { text: '2 lbs beef chuck, cut into 2-inch cubes', footnotes: [1, 2] },
          'Salt to taste',
          '~1 tbsp olive oil (or as much as needed)',
          '1/2 white onion, not chopped',
          '1 inch knob of fresh ginger, peeled',
          '2-3 Roma tomatoes, halved',
          '3 ancho chiles, de-stemmed and de-seeded',
          '4 guajillo chiles, de-stemmed and de-seeded',
          '2+ arbol chiles (more for spicier), de-stemmed and de-seeded',
          '32 oz (4 cups) beef stock',
          '3 garlic cloves, peeled and chopped',
          '4 whole cloves',
          '1 tsp Mexican oregano',
          '1 tsp ground cumin',
          { text: '1 4-inch stick of Ceylon cinnamon', footnotes: [3] },
          '3 bay leaves',
        ],
      },
      {
        heading: 'For the onion soup',
        items: [
          '4 tbsp unsalted butter',
          '4 large yellow onions, sliced',
          '3/4 tsp salt',
          '2 cloves of garlic, minced or pressed',
          '1 tsp fresh thyme (or 1/3 tsp dried)',
          '2 tbsp reposado tequila',
          '1/2 cup of dry sherry',
        ],
      },
      {
        heading: 'Combined soup',
        items: [
          '2 cups water (or as needed)',
          '1/8 cup white vinegar (or as needed)',
          'Salt and pepper to taste',
        ],
      },
      {
        heading: 'For serving',
        items: [
          'Lime juice, for flavor',
          'Baguette slices for each bowl, 1-inch thick',
          '(Optional) Oaxaca or mozzarella cheese, thick 1/4 inch slices',
          '1/2 white onion, chopped',
          'Fresh cilantro, chopped',
          'Lime wedges, for serving',
        ],
      },
    ],
    steps: [
      {
        text: 'Heat a dutch oven or large pot to medium-high. Add a bit of oil, salt the chuck, and immediately sear on all sides.',
      },
      {
        text: 'Preheat the broiler to 500°F. Put half a white onion, the Roma tomato halves, and the knob of ginger on a baking sheet. Drizzle with olive oil and salt, then broil until charred/browned, about 5-10 minutes.',
      },
      {
        text: "Toast the chiles in a skillet over medium heat until fragrant, only 1-2 minutes — don't burn them, or they get bitter. Add chiles to Instant Pot along with charred onion half, ginger, and Roma tomatoes.",
      },
      {
        text: 'When the chuck is seared, put it in the Instant Pot, and remove the Dutch oven from heat.',
      },
      {
        text: 'Add the beef stock, garlic cloves, whole cloves, Mexican oregano, cumin, and cinnamon stick to the Instant Pot. Stir so everything is submerged, then Pressure Cook for 50 minutes.',
      },
      {
        bold: '[Take a break]',
        text: '. The Instant Pot takes ~10 minutes to reach pressure before the 50-minute cook starts. When the Instant Pot has about 20 minutes of cook time left, reheat the Dutch oven to medium heat.',
      },
      {
        text: 'Melt the butter in the Dutch oven, add the sliced onions, and stir to deglaze the fond and coat them. Once translucent, lower the heat to medium-low.',
        note: 'Caramelizing can take 30+ minutes. Stir occasionally and add water to deglaze the browned sugars. If the onions burn and wilt quickly, the heat is too high.',
      },
      {
        text: 'The birria should finish while the onions caramelize. Depressurize the Instant Pot and let it sit about 10 minutes.',
      },
      {
        text: "Remove the chuck and set it aside. Fish out the bay leaves so they don't get blended.",
      },
      {
        text: 'Blend the remaining stock, vegetables, peppers, and spices with a blender or immersion blender.',
      },
      {
        text: 'When the onions are caramelized, add the minced garlic and thyme to the onions and cook about 1 minute until fragrant.',
      },
      {
        text: 'Add the tequila and sherry and deglaze the pot. The alcohol boils off in 1-2 minutes.',
      },
      {
        text: 'Add the blended birria and chuck cubes to the onions and bring to a simmer. Birria is thick, so add water to loosen the broth for onion soup. I used two cups; you may want more.',
      },
      {
        text: 'Add vinegar, salt, and pepper to taste.',
      },
    ],
    servingSteps: [
      {
        text: '(Optional, if adding cheese) Preheat your broiler to 500°F.',
      },
      {
        text: 'Ladle the soup, meat, and onions into your French onion soup bowls, leaving about 1/2 inch of room at the top.',
      },
      {
        text: 'Squeeze lime juice into the bowls now, then put a slice of baguette on top.',
      },
      {
        text: '(Optional, if adding cheese) Add the slices of melted cheese on top, and then broil the bowls for 2-4 minutes until the cheese is bubbly and melted.',
      },
      {
        text: 'Sprinkle chopped white onion and cilantro on top. Serve with a lime wedge.',
      },
    ],
    footnotes: [
      'You can use lamb instead of beef.',
      'I suggest using a leaner cut of beef like chuck. I tried this recipe once with very marbled shortrib and spent over 10 minutes skimming fat off the top. Bit too rich in my opinion with fatty meat.',
      'Ceylon cinnamon is softer than regular cinnamon. If you use a stick of regular, thick cinnamon, make sure you remove it before blending.',
    ],
  },
];

export function getRecipe(slug: string): Recipe | undefined {
  return recipes.find((recipe) => recipe.slug === slug);
}

function normalizeSearch(value: string): string {
  return value.toLowerCase().trim();
}

function levenshtein(a: string, b: string): number {
  const rows = a.length + 1;
  const cols = b.length + 1;
  const grid = Array.from({ length: rows }, () => Array<number>(cols).fill(0));

  for (let i = 0; i < rows; i += 1) grid[i][0] = i;
  for (let j = 0; j < cols; j += 1) grid[0][j] = j;

  for (let i = 1; i < rows; i += 1) {
    for (let j = 1; j < cols; j += 1) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      grid[i][j] = Math.min(
        grid[i - 1][j] + 1,
        grid[i][j - 1] + 1,
        grid[i - 1][j - 1] + cost
      );
    }
  }

  return grid[a.length][b.length];
}

function wordMatches(titleWord: string, queryWord: string): boolean {
  if (titleWord.includes(queryWord) || queryWord.includes(titleWord)) {
    return true;
  }

  const allowedTypos = queryWord.length >= 5 ? 2 : 1;
  return levenshtein(titleWord, queryWord) <= allowedTypos;
}

/**
 * Selected proteins or courses match any chosen tag.
 * Selected diet tags must all be present.
 * An empty group does not narrow the results.
 */
export function recipeMatchesFilters(recipe: Recipe, filters: RecipeFilters): boolean {
  if (
    filters.protein.length > 0 &&
    !filters.protein.some((protein) => recipe.protein.includes(protein))
  ) {
    return false;
  }

  if (
    filters.course.length > 0 &&
    !filters.course.some((course) => recipe.course.includes(course))
  ) {
    return false;
  }

  return filters.diet.every((diet) => recipe.diet.includes(diet));
}

/** Empty queries match every title. Partial and lightly misspelled words still match. */
export function recipeTitleMatches(title: string, query: string): boolean {
  const normalizedQuery = normalizeSearch(query);
  if (!normalizedQuery) {
    return true;
  }

  const normalizedTitle = normalizeSearch(title);
  if (normalizedTitle.includes(normalizedQuery)) {
    return true;
  }

  const titleWords = normalizedTitle.split(/\s+/).filter(Boolean);
  const queryWords = normalizedQuery.split(/\s+/).filter(Boolean);
  return queryWords.every((queryWord) =>
    titleWords.some((titleWord) => wordMatches(titleWord, queryWord))
  );
}
