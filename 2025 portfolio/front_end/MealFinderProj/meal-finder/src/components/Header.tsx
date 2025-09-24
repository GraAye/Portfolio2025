import {
  InputGroup,
  InputLeftElement,
  Input,
  Container,
  Button,
} from "@chakra-ui/react";
import { useForm } from "react-hook-form";
import { IoMdSearch } from "react-icons/io";
import { SearchForm } from "../types/Index";

type Props = {
  onSubmit: (data: SearchForm) => void;
};

export default function Header({ onSubmit }: Props) {
  const { register, formState, handleSubmit } = useForm<SearchForm>();
  return (
    <Container maxW="3xl" mt="1">
      <form onSubmit={handleSubmit(onSubmit)}>
        <InputGroup>
          <InputLeftElement pointerEvents="none">
            <IoMdSearch color="gray" />
          </InputLeftElement>
          <Input
            isInvalid={!!formState.errors.search}
            focusBorderColor={
              !!formState.errors.search ? "crismon" : "blue.500"
            }
            {...register("search", { required: true })}
            type="text"
            placeholder='Intenta con "chicken" o "beans"...'
          />
          <Button ml={2} type="submit" color="white" bgColor="blue.400">
            Buscar
          </Button>
        </InputGroup>
      </form>
    </Container>
  );
}
