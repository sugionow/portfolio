import Navbar from "@/components/navbar";
import { profile } from "@/lib/data";

export default function BlogLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Navbar />
      <main className="min-h-svh pt-28 pb-24 sm:pt-32">{children}</main>
      <footer className="border-t border-line py-8 text-center font-mono text-sm text-muted">
        © {new Date().getFullYear()} {profile.name}, {profile.title}
      </footer>
    </>
  );
}
