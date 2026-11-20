"use client";
import { Order } from "@/interfaces";
import { HStack, Span, Table } from "@chakra-ui/react";
import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";
import { BiDownArrowAlt } from "react-icons/bi";
import { DATE_LOCALE, adminUserInfoPath } from "@/constants";

type SortBy = "createdAt" | "totalPrice" | "userId";

interface Filter {
  sort_by: SortBy;
  value: "asc" | "desc";
}

const AdminOrdersTable = ({ items }: { items: Order[] }) => {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const [filter, setFilter] = useState<Filter | null>(null);

  const handleFilterChange = (sortBy: SortBy) => {
    const newFilter: Filter = !filter
      ? { sort_by: sortBy, value: "asc" }
      : {
          sort_by: sortBy,
          value: filter.value === "asc" ? "desc" : "asc",
        };

    setFilter(newFilter);

    const params = new URLSearchParams(searchParams.toString());
    params.set("sort_by", newFilter.sort_by);
    params.set("order", newFilter.value);

    router.push(`${pathname}?${params.toString()}`);
  };

  return (
    <HStack>
      <Table.Root size="sm">
        <Table.Header>
          <Table.Row>
            <Table.ColumnHeader>Order ID</Table.ColumnHeader>
            <Table.ColumnHeader
              onClick={() => handleFilterChange("createdAt")}
              _hover={{ cursor: "pointer", color: "orange.600" }}
            >
              <HStack justifyContent="flex-start">
                Created At
                {filter &&
                  filter.sort_by === "createdAt" &&
                  (filter.value === "asc" ? (
                    <BiDownArrowAlt />
                  ) : (
                    <BiDownArrowAlt style={{ transform: "rotate(180deg)" }} />
                  ))}
              </HStack>
            </Table.ColumnHeader>
            <Table.ColumnHeader
              textAlign="center"
              onClick={() => handleFilterChange("totalPrice")}
              _hover={{ cursor: "pointer", color: "orange.600" }}
            >
              <HStack justifyContent="center">
                Total Amount
                {filter &&
                  filter.sort_by === "totalPrice" &&
                  (filter.value === "asc" ? (
                    <BiDownArrowAlt />
                  ) : (
                    <BiDownArrowAlt style={{ transform: "rotate(180deg)" }} />
                  ))}
              </HStack>
            </Table.ColumnHeader>
            <Table.ColumnHeader
              textAlign="end"
              onClick={() => handleFilterChange("userId")}
              _hover={{ cursor: "pointer", color: "orange.600" }}
            >
              <HStack justifyContent="flex-end">
                Customer ID
                <Span>
                  {filter &&
                    filter.sort_by === "userId" &&
                    (filter.value === "asc" ? (
                      <BiDownArrowAlt />
                    ) : (
                      <BiDownArrowAlt style={{ transform: "rotate(180deg)" }} />
                    ))}
                </Span>
              </HStack>
            </Table.ColumnHeader>
          </Table.Row>
        </Table.Header>
        <Table.Body>
          {items.map((item) => (
            <Table.Row key={item.id}>
              <Table.Cell>{item.id}</Table.Cell>
              <Table.Cell>
                {item.createdAt.toLocaleDateString(DATE_LOCALE)}{" "}
                {item.createdAt.toLocaleTimeString(DATE_LOCALE)}
              </Table.Cell>
              <Table.Cell textAlign="center">
                ${item.totalPrice.toFixed(2)}
              </Table.Cell>
              <Table.Cell
                textAlign="end"
                textDecoration="underline"
                color="blue.600"
                textDecorationThickness="1px"
              >
                <Link href={adminUserInfoPath(item.userId)}>
                  {item.userId}
                </Link>
              </Table.Cell>
            </Table.Row>
          ))}
        </Table.Body>
      </Table.Root>
    </HStack>
  );
};

export default AdminOrdersTable;
