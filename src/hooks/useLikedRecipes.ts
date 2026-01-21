import { useState } from "react";

const STORAGE_KEY = "likedRecipes";

function readStorage(): string[] {
  if (typeof window === "undefined") return [];
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored ? JSON.parse(stored) : [];
  } catch {
    return [];
  }
}

export function useLikedRecipes() {
  const [liked, setLiked] = useState<string[]>(readStorage());

  const toggleLike = (id: string) => {
    setLiked((prev) => {
      const newLiked = prev.includes(id)
        ? prev.filter((x) => x !== id)
        : [...prev, id];
      localStorage.setItem(STORAGE_KEY, JSON.stringify(newLiked));
      return newLiked;
    });
  };

  const isLiked = (id: string) => liked.includes(id);

  return { liked, isLiked, toggleLike };
}
