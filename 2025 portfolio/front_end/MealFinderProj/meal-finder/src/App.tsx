import { Grid, GridItem, useDisclosure } from "@chakra-ui/react";
import Header from "./components/Header";
import SideNav from "./components/SideNav";
import MainContent from "./components/MainContent";
import { useState } from "react";
import { Category, Meal, MealDetails, SearchForm } from "./types/Index";
import useFetchMeals from "./hooks/useFetchMeals";
import axios from "axios";
import RecipeModal from "./components/RecipeModal";
import useFetch from "./hooks/useFetch";

const baseUrl = "https://www.themealdb.com/api/json/v1/1";
const categoryUrl = `${baseUrl}/list.php?c=list`;
const makeMealUrl = (category: Category) =>
  `${baseUrl}/filter.php?c=${category.strCategory}`;
const defaultCategory: Category = {
  strCategory: "Beef",
};

function App() {
  //* Layout
  const { isOpen, onOpen, onClose } = useDisclosure();
  const [selectedCategory, setSelectedCategory] =
    useState<Category>(defaultCategory);

  //* Fetching with custom hook
  const { data, loading } = useFetchMeals<Category>(categoryUrl);
  const {
    data: dataMeal,
    loading: loadingMeal,
    setData: setMeals,
    setLoading: setLoadingMeals,
  } = useFetchMeals<Meal>(makeMealUrl(selectedCategory));

  //* Fetching meals by name
  const searchAPI = (searchForm: SearchForm) => {
    const nameUrl = `${baseUrl}/search.php?s=${searchForm.search}`;
    setLoadingMeals(true);
    axios
      .get<{ meals: Meal[] }>(nameUrl)
      .then(({ data }) => setMeals(data.meals))
      .finally(() => setLoadingMeals(false));
  };

  //* Fetching meal details
  const {
    fetch,
    loading: loadingMealDetails,
    data: mealDetailData,
  } = useFetch<MealDetails>();
  const searchMealDetails = (meal: Meal) => {
    onOpen();
    fetch(`${baseUrl}/lookup.php?i=${meal.idMeal}`);
  };

  return (
    <>
      <Grid
        templateAreas={`"header header"
                  "nav main"
                  `}
        gridTemplateRows={"60px 1fr"}
        gridTemplateColumns={{ sm: `0 1fr`, md: `250px 1fr` }}
        fontSize={14}
      >
        <GridItem
          boxShadow="lg"
          zIndex="1"
          pos="sticky"
          top="0"
          pt="7px"
          bg="white"
          area={"header"}
        >
          <Header onSubmit={searchAPI} />
        </GridItem>
        <GridItem
          pos="sticky"
          top="60px"
          left="0"
          p="5"
          area={"nav"}
          height="calc(100vh - 60px)"
          overflowY="auto"
        >
          <SideNav
            categories={data}
            loading={loading}
            selectedCategory={selectedCategory}
            setSelectedCategory={setSelectedCategory}
          />
        </GridItem>
        <GridItem p="4" bg="gray.100" area={"main"}>
          <MainContent
            openRecipe={searchMealDetails}
            meals={dataMeal}
            loading={loadingMeal}
          />
        </GridItem>
      </Grid>
      <RecipeModal
        data={mealDetailData}
        isOpen={isOpen}
        onClose={onClose}
        loading={loadingMealDetails}
      />
    </>
  );
}

export default App;
