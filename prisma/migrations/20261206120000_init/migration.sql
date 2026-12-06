CREATE TYPE "RequestStatus" AS ENUM ('NEW', 'CLARIFYING', 'OPTIONS_SENT', 'PARENT_REPLIED', 'CLOSED');

CREATE TABLE "requests" (
  "id" TEXT NOT NULL,
  "child_age" INTEGER NOT NULL,
  "district" TEXT NOT NULL,
  "convenient_time" TEXT NOT NULL,
  "contact_method" TEXT NOT NULL,
  "status" "RequestStatus" NOT NULL DEFAULT 'NEW',
  "comment" TEXT NOT NULL DEFAULT '',
  "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "updated_at" TIMESTAMP(3) NOT NULL,
  CONSTRAINT "requests_pkey" PRIMARY KEY ("id")
);

CREATE INDEX "requests_created_at_id_idx" ON "requests"("created_at", "id");
