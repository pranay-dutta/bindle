"use client";
import { Tabs } from "@chakra-ui/react";
import Link from "next/link";

interface AddressTabsProps {
  defaultValue: "addresses" | "new" | "edit";
}
const AddressTabs = ({ defaultValue }: AddressTabsProps) => {
  return (
    <Tabs.Root defaultValue={defaultValue} size="lg" colorPalette="orange">
      <Tabs.List>
        <Tabs.Trigger value="addresses" asChild color="orange.700">
          <Link href="/addresses">Addresses</Link>
        </Tabs.Trigger>
        <Tabs.Trigger value="new" asChild color="orange.700">
          <Link href="/addresses/new">New Address</Link>
        </Tabs.Trigger>
        <Tabs.Trigger value="edit" color="orange.700" disabled>
          Edit Address
        </Tabs.Trigger>
      </Tabs.List>
    </Tabs.Root>
  );
};
export default AddressTabs;
