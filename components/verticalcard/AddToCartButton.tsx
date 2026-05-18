import { NytBook } from "@/generated/prisma/browser";
import { Button } from "@chakra-ui/react";
import axios from "axios";
import React from "react";

const AddToCartButton = ({ book }: { book: NytBook }) => {
  const [isAdded, setIsAdded] = React.useState(false);

  const onAddToCart = () => {
    try {
      axios.post("/api/cart", { book });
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
      w="max-content"
      borderRadius={0}
    >
      {isAdded ? "Added to Cart" : "Add to Cart"}
    </Button>
  );
};

export default AddToCartButton;
