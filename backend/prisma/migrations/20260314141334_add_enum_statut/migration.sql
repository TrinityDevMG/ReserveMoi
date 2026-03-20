/*
  Warnings:

  - You are about to alter the column `statut` on the `reservation` table. The data in that column could be lost. The data in that column will be cast from `VarChar(191)` to `Enum(EnumId(0))`.

*/
-- AlterTable
ALTER TABLE `reservation` MODIFY `statut` ENUM('CONFIRMEE', 'ANNULEE', 'BLOQUEE') NOT NULL DEFAULT 'CONFIRMEE';
