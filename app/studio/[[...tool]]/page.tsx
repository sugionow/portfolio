import { NextStudio } from "next-sanity/studio";
import config from "../../../sanity.config";
import { isSanityConfigured } from "@/sanity/env";

export const dynamic = "force-static";
export { metadata, viewport } from "next-sanity/studio";

export default function StudioPage() {
  if (!isSanityConfigured) {
    // Inline styles: Sanity's unlayered CSS on this route overrides Tailwind utilities
    return (
      <main style={{ maxWidth: 576, margin: "0 auto", padding: "96px 24px", lineHeight: 1.7, color: "var(--body)" }}>
        <h1 style={{ fontSize: 24, fontWeight: 700, color: "var(--ink)" }}>Blog studio is not connected yet</h1>
        <p style={{ marginTop: 16 }}>
          Set <code>NEXT_PUBLIC_SANITY_PROJECT_ID</code> (and optionally <code>NEXT_PUBLIC_SANITY_DATASET</code>) in{" "}
          <code>.env.local</code> and in Vercel, then reload this page. See the README for the full setup.
        </p>
      </main>
    );
  }
  return <NextStudio config={config} />;
}
