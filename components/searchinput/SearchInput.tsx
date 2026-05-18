"use client";

import { Button, Flex, Input } from "@chakra-ui/react";
import { useRouter, useSearchParams } from "next/navigation";
import { useCallback } from "react";
import { useForm } from "react-hook-form";
import { CiSearch } from "react-icons/ci";

const SearchInput = () => {
  const { register, handleSubmit } = useForm();
  const router = useRouter();
  const searchParams = useSearchParams();

  const onSubmit = handleSubmit((data) => {
    router.push("/search");
    createQueryString("query", data.query);
    createQueryString("page", "1");
  });

  const createQueryString = useCallback(
    (name: string, value: string) => {
      const params = new URLSearchParams(searchParams.toString());
      params.set(name, value);

      return params.toString();
    },
    [searchParams],
  );

  return (
    <Flex as="form" gap="2" w="100%" maxW="xl" onSubmit={onSubmit}>
      <Input
        placeholder="Search book..."
        {...register("query")}
        rounded="none"
        bg="gray.100"
        outline="none"
        border="none"
      />
      <Button
        type="submit"
        colorPalette="orange"
        variant="subtle"
        rounded="none"
      >
        <CiSearch />
      </Button>
    </Flex>
  );
};

export default SearchInput;
