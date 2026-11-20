"use client";

import { IconButton, Table, Box, HStack, Badge } from "@chakra-ui/react";
import { Book } from "@/interfaces";
import Image from "next/image";
import { toNormalCase } from "@/utils";
import { CiEdit } from "react-icons/ci";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";
import { BiDownArrowAlt } from "react-icons/bi";
import { MdAttachMoney } from "react-icons/md";

type SortBy = "title" | "price" | "author";

interface Filter {
  sort_by: SortBy;
  value: "asc" | "desc";
}

const ProductTable = ({ products }: { products: Book[] }) => {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const [filter, setFilter] = useState<Filter | null>(null);

  const handleFilterChange = (sortBy: SortBy) => {
    const newFilter: Filter = {
      sort_by: sortBy,
      value: filter?.value === "asc" ? "desc" : "asc",
    };
    setFilter(newFilter);

    const params = new URLSearchParams(searchParams.toString());
    params.set("sort_by", newFilter.sort_by);
    params.set("order", newFilter.value);

    router.push(`${pathname}?${params.toString()}`);
  };

  return (
    <Table.Root>
      <Table.Header>
        <Table.Row>
          <Table.ColumnHeader>Image</Table.ColumnHeader>
          <Table.ColumnHeader
            _hover={{ cursor: "pointer", color: "orange.600" }}
            onClick={() => handleFilterChange("title")}
          >
            <HStack justifyContent="flex-start">
              Title
              {filter &&
                filter.sort_by === "title" &&
                (filter.value === "asc" ? (
                  <BiDownArrowAlt />
                ) : (
                  <BiDownArrowAlt style={{ transform: "rotate(180deg)" }} />
                ))}
            </HStack>
          </Table.ColumnHeader>
          <Table.ColumnHeader
            _hover={{ cursor: "pointer", color: "orange.600" }}
            onClick={() => handleFilterChange("author")}
          >
            <HStack justifyContent="flex-start">
              Author
              {filter &&
                filter.sort_by === "author" &&
                (filter.value === "asc" ? (
                  <BiDownArrowAlt />
                ) : (
                  <BiDownArrowAlt style={{ transform: "rotate(180deg)" }} />
                ))}
            </HStack>
          </Table.ColumnHeader>
          <Table.ColumnHeader
            _hover={{ cursor: "pointer", color: "orange.600" }}
            onClick={() => handleFilterChange("price")}
          >
            <HStack justifyContent="flex-start">
              Price
              {filter &&
                filter.sort_by === "price" &&
                (filter.value === "asc" ? (
                  <BiDownArrowAlt />
                ) : (
                  <BiDownArrowAlt style={{ transform: "rotate(180deg)" }} />
                ))}
            </HStack>
          </Table.ColumnHeader>
          <Table.ColumnHeader textAlign="end">Edit</Table.ColumnHeader>
        </Table.Row>
      </Table.Header>
      <Table.Body>
        {products.map((product) => (
          <Table.Row
            key={product.id}
            cursor="pointer"
            _hover={{ bg: "gray.50" }}
          >
            <Table.Cell p={1}>
              <Box
                w="40px"
                position="relative"
                aspectRatio={2 / 3}
                overflow="hidden"
                rounded="sm"
              >
                <Image
                  src={product.image}
                  alt={product.title}
                  sizes="40px"
                  loading="lazy"
                  fill
                />
              </Box>
            </Table.Cell>
            <Table.Cell>{toNormalCase(product.title)}</Table.Cell>
            <Table.Cell>{product.author}</Table.Cell>
            <Table.Cell>
              <Badge variant="subtle" fontSize="sm">
                <MdAttachMoney />
                {product.price.toFixed(2)}
              </Badge>
            </Table.Cell>
            <Table.Cell textAlign="end">
              <IconButton variant="ghost" colorPalette="orange">
                <CiEdit />
              </IconButton>
            </Table.Cell>
          </Table.Row>
        ))}
      </Table.Body>
    </Table.Root>
  );
};

export default ProductTable;
