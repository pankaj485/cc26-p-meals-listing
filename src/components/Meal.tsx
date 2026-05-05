import type { Meal } from "../types";

const MealCard = ({ meal }: { meal: Meal }) => {
  const ingredients = Array.from({ length: 20 }, (_, i) => {
    const ingredient = meal[`strIngredient${i + 1}` as keyof Meal] as string;
    const measure = meal[`strMeasure${i + 1}` as keyof Meal] as string;
    return ingredient?.trim() ? `${measure?.trim()} ${ingredient.trim()}`.trim() : null;
  }).filter(Boolean) as string[];

  return (
    <div className="bg-white shadow-lg rounded-lg overflow-hidden hover:shadow-xl transition flex flex-col">
      <img
        src={meal.strMealThumb}
        alt={meal.strMeal}
        className="w-full h-48 object-cover"
      />

      <div className="p-4 flex flex-col flex-1">
        <h2 className="text-lg font-semibold mb-1">{meal.strMeal}</h2>

        <div className="flex gap-2 text-xs mb-3">
          <span className="bg-orange-100 text-orange-700 px-2 py-0.5 rounded">
            {meal.strCategory}
          </span>
          <span className="bg-blue-100 text-blue-700 px-2 py-0.5 rounded">
            {meal.strArea}
          </span>
          {meal.strTags && (
            <span className="bg-green-100 text-green-700 px-2 py-0.5 rounded">
              {meal.strTags.split(",")[0]}
            </span>
          )}
        </div>

        <p className="text-sm text-gray-600 line-clamp-3 mb-3">
          {meal.strInstructions}
        </p>

        {ingredients.length > 0 && (
          <div className="mt-auto">
            <p className="text-xs font-semibold text-gray-500 uppercase mb-1">
              Ingredients
            </p>
            <ul className="text-xs text-gray-600 grid grid-cols-2 gap-x-2 gap-y-0.5">
              {ingredients.slice(0, 8).map((item, i) => (
                <li key={i} className="truncate">• {item}</li>
              ))}
              {ingredients.length > 8 && (
                <li className="text-gray-400">+{ingredients.length - 8} more</li>
              )}
            </ul>
          </div>
        )}

        <div className="mt-4 flex gap-2">
          {meal.strYoutube && (
            <a
              href={meal.strYoutube}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs text-red-500 hover:underline"
            >
              Watch on YouTube
            </a>
          )}
          {meal.strSource && (
            <a
              href={meal.strSource}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs text-blue-500 hover:underline"
            >
              Source
            </a>
          )}
        </div>
      </div>
    </div>
  );
};

export { MealCard };
