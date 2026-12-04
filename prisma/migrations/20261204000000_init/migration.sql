-- CreateEnum
CREATE TYPE "MessageStatus" AS ENUM ('NEW', 'READ', 'ARCHIVED');

-- CreateTable
CREATE TABLE "PortfolioContactMessage" (
    "id" TEXT NOT NULL,
    "name" VARCHAR(80) NOT NULL,
    "email" VARCHAR(190) NOT NULL,
    "subject" VARCHAR(140) NOT NULL,
    "message" VARCHAR(4000) NOT NULL,
    "status" "MessageStatus" NOT NULL DEFAULT 'NEW',
    "ipHash" VARCHAR(64),
    "userAgent" VARCHAR(300),
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "PortfolioContactMessage_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "PortfolioContactMessage_createdAt_idx" ON "PortfolioContactMessage"("createdAt");

-- CreateIndex
CREATE INDEX "PortfolioContactMessage_status_idx" ON "PortfolioContactMessage"("status");

-- CreateIndex
CREATE INDEX "PortfolioContactMessage_ipHash_createdAt_idx" ON "PortfolioContactMessage"("ipHash", "createdAt");
