-- Store order money with cents precision instead of whole integers.
ALTER TABLE "order"
  ALTER COLUMN "totalPrice" TYPE DECIMAL(10, 2)
  USING "totalPrice"::DECIMAL(10, 2);

ALTER TABLE "order_item"
  ALTER COLUMN "price" TYPE DECIMAL(10, 2)
  USING "price"::DECIMAL(10, 2);
