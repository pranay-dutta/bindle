"use client";
import { Book } from "@/interfaces";
import { Button } from "@chakra-ui/react";
import { ButtonProps } from "@chakra-ui/react";

import axios from "axios";
import { useState } from "react";
import { API_ROUTES } from "@/constants";

const AddToCartButton = ({ book, ...props }: { book: Book } & ButtonProps) => {
  const [isAdded, setIsAdded] = useState(false);

  const onAddToCart = async () => {
    if (isAdded) return;

    try {
      await axios.post(API_ROUTES.cartItem, { bookId: book.id });
      setIsAdded(true);
    } catch (error) {
      console.error("Failed to add to cart", error);
      setIsAdded(false);
    }
  };
  return (
    <Button
      onClick={onAddToCart}
      size="xs"
      colorPalette="orange"
      variant={isAdded ? "solid" : "subtle"}
      bg={isAdded ? "orange.700" : undefined}
      color={isAdded ? "white" : undefined}
      _hover={isAdded ? { bg: "orange.800" } : undefined}
      w="max-content"
      borderRadius={0}
      {...props}
    >
      {isAdded ? "Added to Cart" : "Add to Cart"}
    </Button>
  );
};

export default AddToCartButton;
