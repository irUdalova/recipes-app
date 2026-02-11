import { useState } from "react";

type RecipeImageParam = {
  path: string;
  className: string;
  title: string;
};

export function RecipeImage({ path, className, title }: RecipeImageParam) {
  const fallbackUrl = "/assets/img/no-image.png";
  const [imgUrl, setImgUrl] = useState(path);
  return (
    <img
      alt={title}
      className={className}
      src={imgUrl}
      onError={() => {
        setImgUrl(fallbackUrl);
      }}
    />
  );
}
