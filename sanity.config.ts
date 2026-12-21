"use client";

/**
 * Sanity Studio, embedded at /studio. Write blog posts there after signing in.
 * Needs NEXT_PUBLIC_SANITY_PROJECT_ID (see sanity/env.ts and README).
 */
import { defineConfig } from "sanity";
import { structureTool } from "sanity/structure";
import { apiVersion, dataset, projectId } from "./sanity/env";
import { schemaTypes } from "./sanity/schemaTypes";

export default defineConfig({
  name: "sugiono-blog",
  title: "Sugiono Blog",
  basePath: "/studio",
  projectId: projectId || "missing-project-id",
  dataset,
  apiVersion,
  schema: { types: schemaTypes },
  plugins: [structureTool()],
});
