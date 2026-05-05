import { useEffect, useState } from "react";
import "./App.css";
import { MealCard } from "./components/Meal.js";
import type { ApiRes, Meal } from "./types.js";

function App() {
  const [meals, setMeals] = useState<Meal[]>([]);

  useEffect(() => {
    const API_ENDPOINT = "https://api.freeapi.app/api/v1/public/meals";

    fetch(API_ENDPOINT)
      .then((_) => _.json())
      .then((res: ApiRes) => {
        if (res.success && res.statusCode === 200) {
          setMeals(res.data.data);
        }
      });
  }, []);

  return (
    <div className="bg-slate-200 p-4 w-max-[1200px]">
      <h1 className="text-center text-2xl font-semibold">FreeAPI Meals</h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 m-4 max-w-300 mx-auto mt-10">
        {meals?.map((meal) => (
          <MealCard key={meal.idMeal} meal={meal} />
        ))}
      </div>
    </div>
  );
}

export default App;
