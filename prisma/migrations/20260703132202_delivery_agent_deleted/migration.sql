/*
  Warnings:

  - You are about to drop the column `deliveryAgentId` on the `Delivery` table. All the data in the column will be lost.
  - You are about to drop the `DeliveryAgent` table. If the table is not empty, all the data it contains will be lost.

*/
-- DropForeignKey
ALTER TABLE "Delivery" DROP CONSTRAINT "Delivery_deliveryAgentId_fkey";

-- AlterTable
ALTER TABLE "Delivery" DROP COLUMN "deliveryAgentId";

-- AlterTable
ALTER TABLE "Payment" ADD COLUMN     "details" TEXT;

-- DropTable
DROP TABLE "DeliveryAgent";
