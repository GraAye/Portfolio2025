import {
  Card,
  CardBody,
  Heading,
  CardFooter,
  Button,
  Image,
  Text,
} from "@chakra-ui/react";
import { Meal } from "../types/Index";

type Props = {
  meal: Meal;
  openRecipe: () => void;
};

export default function MealCard({ meal, openRecipe }: Props) {
  return (
    <Card boxShadow="lg">
      <CardBody>
        <Image src={meal.strMealThumb} borderRadius="lg" alt={meal.strMeal} />
        <Heading size="md" color="blue.400">
          <Text mt="4">{meal.strMeal}</Text>
        </Heading>
      </CardBody>
      <CardFooter pt="0">
        <Button
          onClick={openRecipe}
          variant="solid"
          color="white"
          bgColor="blue.400"
        >
          Ver receta
        </Button>
      </CardFooter>
    </Card>
  );
}
