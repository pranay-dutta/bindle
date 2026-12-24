import { Book, CartItem } from "@/interfaces"
import { ScrollArea } from "@chakra-ui/react"
import { PropsWithChildren } from "react"

export type CartItemProps = CartItem & { book: Book }
export type MyShoppingCartProps = { items: (CartItem & { book: Book })[] }
export type MyOrderProps = { items: (CartItem & { book: Book })[] }
export type ScrollableContainerProps = PropsWithChildren<ScrollArea.RootProps>
