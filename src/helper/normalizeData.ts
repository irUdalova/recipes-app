type MealApi = {
  [key: string]: string | null;
};

export type Ingredient = {
  name: string;
  measure: string;
};

export function extractIngredients(meal: MealApi): Ingredient[] {
  const ingredients: Ingredient[] = [];

  for (let i = 1; i <= 20; i++) {
    const name = meal[`strIngredient${i}`];
    const measure = meal[`strMeasure${i}`];

    if (name && name.trim()) {
      ingredients.push({
        name: name.trim(),
        measure: measure?.trim() ?? "",
      });
    }
  }

  return ingredients;
}

export function normalizeInstructions(text: string): string[] {
  return (
    text
      // normalize line endings
      .replace(/\r\n/g, "\n")
      // split on double newlines OR numbered steps
      .split(/\n\s*\n|\n\d+\n/)
      // clean each step
      .map((step) =>
        step
          .replace(/^\d+\s*/, "") // remove leading numbers
          .trim(),
      )
      // remove empty steps
      .filter(Boolean)
  );
}
