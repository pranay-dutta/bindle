import {
  Box,
  EmptyState,
  Heading,
  HStack,
  VStack,
  Text,
  Separator,
  Container,
  Flex,
  Span,
} from "@chakra-ui/react";
import { LuShoppingCart } from "react-icons/lu";
import { CartItem, Book } from "@/interfaces";
import BookImage from "@/components/bookimage/BookImage";
import BookPrice from "@/components/bookprice/BookPrice";
import { formatPrice, getDiscountedPrice } from "@/utils/price";
import RemoveFromCartButton from "@/components/buttons/RemoveFromCartButton";
import { requireSession } from "@/lib/betterauth/server";
import { getOrCreateCart } from "@/lib/cart";
import { getAllCartItems } from "@/lib/cartitem";
import { toNormalCase } from "@/utils";
import { Fragment, PropsWithChildren } from "react";

const CartPage = async () => {
  const session = await requireSession();
  if (!session) return <EmptyCart />;

  const cart = await getOrCreateCart(session.user.id);
  const items = await getAllCartItems(cart.id);
  const reversedItems = items.sort((a, b) => b.quantity - a.quantity);

  return (
    <Container maxW="10xl">
      <Flex gap={4}>
        <Box flex={1}>
          <MyShoppingCart items={reversedItems} />
        </Box>
        <Box flex={1}>
          <MyOrder items={reversedItems} />
        </Box>
      </Flex>
    </Container>
  );
};

const Item = ({ book, ...other }: CartItem & { book: Book }) => {
  return (
    <HStack gap={8}>
      <BookImage src={book.image} alt={book.title} />

      <HStack height="stretch" flex={1} justifyContent="space-between">
        {/* book title & author and price*/}
        <VStack
          height="stretch"
          justifyContent="space-between"
          alignItems="flex-start"
        >
          <Box>
            <Text fontSize="md" fontWeight="medium" fontFamily="inherit">
              {toNormalCase(book.title)}
            </Text>
            <Text fontSize="small" color="gray.500">
              {book.author}
            </Text>
          </Box>
          <BookPrice price={book.price} discount={book.discount} />
        </VStack>

        {/* remove button and quantity */}
        <VStack
          height="stretch"
          justifyContent="space-between"
          alignItems="flex-end"
        >
          <RemoveFromCartButton itemId={other.id} />
          <UpdateQuantity
            cartId={other.cartId}
            itemId={other.id}
            quantity={other.quantity}
          />
        </VStack>
      </HStack>
    </HStack>
  );
};
const MyShoppingCart = async ({
  items,
}: {
  items: (CartItem & { book: Book })[];
}) => {
  return (
    <Box>
      <Heading fontFamily="inherit" my={6}>
        My Shopping <Span color="orange.500"> Cart</Span>
      </Heading>

      <ChakraScrollArea
        size="sm"
        width="full"
        display="flex"
        gap={6}
        p={6}
        border="1px solid"
        borderColor="orange.100"
        transition="all 0.2s ease-in-out"
        _hover={{ bg: "orange.50/20" }}
      >
        {items.map((item) => (
          <Fragment key={item.id}>
            <Item {...item} book={item.book} />
            <Separator />
          </Fragment>
        ))}

        {items.length === 0 && <EmptyCart />}
      </ChakraScrollArea>
    </Box>
  );
};

const MyOrder = async ({ items }: { items: (CartItem & { book: Book })[] }) => {
  const total = items.reduce(
    (total, item) =>
      total +
      getDiscountedPrice(item.book.price, item.book.discount) * item.quantity,
    0,
  );

  return (
    <Box height="full">
      <Heading fontFamily="inherit" my={6}>
        My <Span color="orange.500">Order</Span>
      </Heading>

      <VStack
        height="2xl"
        gap={2}
        p={6}
        border="1px solid"
        borderColor="orange.100"
        transition="all 0.2s ease-in-out"
        _hover={{ bg: "orange.50/20" }}
      >
        {/* Order items name and price */}
        <ChakraScrollArea
          size="sm"
          width="full"
          display="flex"
          flexDirection="column"
          pr={6}
        >
          {items.map((item) => (
            <HStack key={item.id} justifyContent="space-between" width="full">
              <Text color="gray.700" fontSize="sm">
                {item.quantity} <Span color="orange.500">x</Span>{" "}
                {toNormalCase(item.book.title)}
              </Text>
              <Text color="orange.500" fontWeight="bold">
                {formatPrice(
                  getDiscountedPrice(item.book.price, item.book.discount) *
                    item.quantity,
                )}
              </Text>
            </HStack>
          ))}
          {items.length === 0 && <EmptyCart />}
          <Separator />
          <Text
            display="flex"
            fontSize="xl"
            fontWeight="bold"
            width="full"
            justifyContent="space-between"
          >
            <Span color="gray.700">Total </Span>
            {formatPrice(total)}
          </Text>
        </ChakraScrollArea>
        <CheckoutButton />
      </VStack>
    </Box>
  );
};

const EmptyCart = () => {
  return (
    <EmptyState.Root size="lg" py={20}>
      <EmptyState.Content>
        <EmptyState.Indicator>
          <LuShoppingCart />
        </EmptyState.Indicator>
        <VStack textAlign="center">
          <EmptyState.Title>Your cart is empty</EmptyState.Title>
          <EmptyState.Description>
            Explore our products and add items to your cart
          </EmptyState.Description>
        </VStack>
      </EmptyState.Content>
    </EmptyState.Root>
  );
};

export default CartPage;

import { ScrollArea } from "@chakra-ui/react";
import UpdateQuantity from "@/components/updatequantity/UpdateQuantity";
import CheckoutButton from "./CheckoutButton";
type ScrollAreaProps = PropsWithChildren<ScrollArea.RootProps>;

const ChakraScrollArea = (props: ScrollAreaProps) => (
  <ScrollArea.Root {...props} height="2xl">
    <ScrollArea.Viewport>
      <ScrollArea.Content spaceY="4" textStyle="sm">
        {props.children}
      </ScrollArea.Content>
    </ScrollArea.Viewport>
    <ScrollArea.Scrollbar>
      <ScrollArea.Thumb />
    </ScrollArea.Scrollbar>
    <ScrollArea.Corner />
  </ScrollArea.Root>
);
