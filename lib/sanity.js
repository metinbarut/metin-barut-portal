import { createClient } from "@sanity/client";
import imageUrlBuilder from "@sanity/image-url";
const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID;
export const sanityConfigured = Boolean(projectId && process.env.NEXT_PUBLIC_SANITY_DATASET);
export const client = sanityConfigured ? createClient({
  projectId, dataset: process.env.NEXT_PUBLIC_SANITY_DATASET || "production",
  apiVersion: process.env.NEXT_PUBLIC_SANITY_API_VERSION || "2024-03-28",
  useCdn: true,
}) : null;
const builder = client ? imageUrlBuilder(client) : null;
export const imageUrl = (source) => source && builder ? builder.image(source).width(1200).auto("format").url() : "";
/** Returns null when a fetch fails, unless throwOnError is set: use it where null means "does not exist". */
export async function sanityFetch(query, params = {}, { throwOnError = false } = {}) {
  if (!client) return null;
  try { return await client.fetch(query, params); } catch (error) {
    console.error("Sanity fetch failed:", error.message);
    if (throwOnError) throw error;
    return null;
  }
}
