import { createClient, type ClientConfig } from "next-sanity";

const config: ClientConfig = {
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET,
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID,
  apiVersion: process.env.NEXT_PUBLIC_SANITY_API_VERSION || "2026-01-17",
  useCdn: true,
};

export const client = createClient(config);

/**
 * Pages that cannot render without a document call this when a query comes
 * back empty, so a failed build names the project and dataset it queried
 * instead of crashing on `undefined`.
 */
export const missingDocument = (type: string) =>
  new Error(
    `No published "${type}" document in Sanity project "${config.projectId}", dataset "${config.dataset}" (API ${config.apiVersion}).`,
  );
