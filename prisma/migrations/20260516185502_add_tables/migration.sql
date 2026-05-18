-- CreateTable
CREATE TABLE "Sale" (
    "title" TEXT NOT NULL,
    "author" VARCHAR(255) NOT NULL,
    "bookImage" VARCHAR(255) NOT NULL,
    "salePercent" DOUBLE PRECISION NOT NULL,
    "isbn10" VARCHAR(255) NOT NULL,
    "isbn13" VARCHAR(255) NOT NULL,
    "price" INTEGER NOT NULL,

    CONSTRAINT "Sale_pkey" PRIMARY KEY ("title")
);

-- CreateTable
CREATE TABLE "Cart" (
    "id" TEXT NOT NULL,
    "userId" TEXT NOT NULL,

    CONSTRAINT "Cart_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "CartItem" (
    "id" TEXT NOT NULL,
    "cartId" TEXT NOT NULL,
    "bookTitle" VARCHAR(255) NOT NULL,
    "price" INTEGER NOT NULL,
    "image" VARCHAR(255) NOT NULL,
    "quantity" INTEGER NOT NULL,

    CONSTRAINT "CartItem_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "NytBook" (
    "title" TEXT NOT NULL,
    "author" VARCHAR(255) NOT NULL,
    "amazon_product_url" VARCHAR(255) NOT NULL,
    "book_image" VARCHAR(255) NOT NULL,
    "description" TEXT NOT NULL,
    "price" INTEGER NOT NULL,
    "primary_isbn10" TEXT NOT NULL,
    "primary_isbn13" TEXT NOT NULL,
    "list_id" INTEGER,

    CONSTRAINT "NytBook_pkey" PRIMARY KEY ("title")
);

-- CreateTable
CREATE TABLE "NytBookList" (
    "id" INTEGER NOT NULL,
    "list_name" TEXT NOT NULL,
    "list_name_encoded" TEXT NOT NULL,

    CONSTRAINT "NytBookList_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "OpenLibBook" (
    "title" TEXT NOT NULL,
    "author" VARCHAR(255) NOT NULL,
    "amazonProductUrl" VARCHAR(255) NOT NULL,
    "bookImage" VARCHAR(255) NOT NULL,
    "description" TEXT NOT NULL,
    "price" INTEGER NOT NULL,
    "primaryIsbn10" VARCHAR(255) NOT NULL,
    "primaryIsbn13" VARCHAR(255) NOT NULL,
    "workId" TEXT NOT NULL,

    CONSTRAINT "OpenLibBook_pkey" PRIMARY KEY ("title")
);

-- CreateTable
CREATE TABLE "Order" (
    "id" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "totalPrice" INTEGER NOT NULL,
    "userId" TEXT NOT NULL,

    CONSTRAINT "Order_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "OrderItem" (
    "id" TEXT NOT NULL,
    "bookTitle" VARCHAR(255) NOT NULL,
    "quantity" INTEGER NOT NULL,
    "price" INTEGER NOT NULL,
    "image" VARCHAR(255) NOT NULL,
    "orderId" TEXT NOT NULL,

    CONSTRAINT "OrderItem_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "User" (
    "id" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "fullName" VARCHAR(255) NOT NULL,

    CONSTRAINT "User_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Address" (
    "id" TEXT NOT NULL,
    "fullName" VARCHAR(255) NOT NULL,
    "mobileNumber" VARCHAR(15) NOT NULL,
    "addressLine1" VARCHAR(255) NOT NULL,
    "addressLine2" VARCHAR(255),
    "city" VARCHAR(255) NOT NULL,
    "state" VARCHAR(255) NOT NULL,
    "postalCode" VARCHAR(20) NOT NULL,
    "country" VARCHAR(255) NOT NULL,
    "isDefault" BOOLEAN NOT NULL DEFAULT false,
    "userId" TEXT NOT NULL,

    CONSTRAINT "Address_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "Cart_userId_key" ON "Cart"("userId");

-- CreateIndex
CREATE UNIQUE INDEX "CartItem_cartId_bookTitle_key" ON "CartItem"("cartId", "bookTitle");

-- CreateIndex
CREATE UNIQUE INDEX "NytBook_primary_isbn13_key" ON "NytBook"("primary_isbn13");

-- CreateIndex
CREATE UNIQUE INDEX "OpenLibBook_workId_key" ON "OpenLibBook"("workId");

-- CreateIndex
CREATE UNIQUE INDEX "User_email_key" ON "User"("email");

-- AddForeignKey
ALTER TABLE "Cart" ADD CONSTRAINT "Cart_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "CartItem" ADD CONSTRAINT "CartItem_cartId_fkey" FOREIGN KEY ("cartId") REFERENCES "Cart"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "NytBook" ADD CONSTRAINT "NytBook_list_id_fkey" FOREIGN KEY ("list_id") REFERENCES "NytBookList"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Order" ADD CONSTRAINT "Order_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "OrderItem" ADD CONSTRAINT "OrderItem_orderId_fkey" FOREIGN KEY ("orderId") REFERENCES "Order"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Address" ADD CONSTRAINT "Address_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
