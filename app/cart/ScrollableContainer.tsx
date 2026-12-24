import { ScrollArea } from "@chakra-ui/react"
import { ScrollableContainerProps } from "./cartTypes"

/**
 * Helper component that wraps its children in a scrollable container
 */
const ScrollableContainer = (props: ScrollableContainerProps) => {
  return (
    <ScrollArea.Root height="2xl" {...props}>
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
  )
}

export default ScrollableContainer
