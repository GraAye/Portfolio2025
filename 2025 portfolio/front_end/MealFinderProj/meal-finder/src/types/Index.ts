export type Category = {
  strCategory: string;
};

export type CategoriesResponse = {
  meals: Category[];
};

export type Meal = {
  strMeal: string;
  strMealThumb: string;
  idMeal: string;
};

export type SearchForm = {
  search: string;
};

//* Details of a meal using a dynamic key
export type MealDetails = {
  [key: string]: string;
};
