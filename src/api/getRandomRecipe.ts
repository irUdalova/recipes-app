import type { TRecipe } from "./getRecipe";

export async function getRandomRecipe(): Promise<TRecipe> {
  const response = await fetch(
    `https://www.themealdb.com/api/json/v1/1/random.php`,
  );
  if (!response.ok) {
    throw new Error("Failed to get random recipe");
  }
  const data = await response.json();
  return data.meals[0];
}
