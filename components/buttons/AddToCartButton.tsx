import { Book } from "@/generated/prisma/browser";
import { Button } from "@chakra-ui/react";
import axios from "axios";
import { useState } from "react";

const AddToCartButton = ({ book }: { book: Book }) => {
  const [isAdded, setIsAdded] = useState(false);

  const onAddToCart = async () => {
    if (isAdded) return;

    try {
      await axios.post("/api/cart/item", { bookId: book.id });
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
