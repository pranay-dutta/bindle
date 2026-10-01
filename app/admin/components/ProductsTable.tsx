"use client";

import { IconButton, Table, Box } from "@chakra-ui/react";
import { Book } from "@/interfaces";
import Image from "next/image";
import { toNormalCase } from "@/utils";
import { CiEdit } from "react-icons/ci";
import { RxTrash } from "react-icons/rx";

const ProductTable = ({ products }: { products: Book[] }) => {
  return (
    <Table.Root>
      <Table.Header>
        <Table.Row>
          <Table.ColumnHeader>Image</Table.ColumnHeader>
          <Table.ColumnHeader>Name</Table.ColumnHeader>
          <Table.ColumnHeader>Price</Table.ColumnHeader>
          <Table.ColumnHeader textAlign="end">Delete</Table.ColumnHeader>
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
            <Table.Cell>{product.price}</Table.Cell>
            <Table.Cell textAlign="end">
              <IconButton variant="ghost" colorPalette="red">
                <RxTrash />
              </IconButton>
            </Table.Cell>
            <Table.Cell textAlign="end">
              <IconButton variant="ghost" colorPalette="blue">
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
