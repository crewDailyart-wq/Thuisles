import { MERKNAAM } from "@/lib/merk";
import type { Metadata } from "next";
import Link from "next/link";
import { LESSEN } from "@/components/les/lessen";

export const metadata: Metadata = { title: `Gouden lessen · ${MERKNAAM}`, robots: { index: false, follow: false } };

/** Alleen de gouden lessen, om ze los te bekijken (profiel Testkind). Schrijft niets naar de database. */
export default function Pagina() {
  const gouden = LESSEN.filter((l) => /-gouden(-|$)/.test(l.id));
  return (
    <main style={{ minHeight: "100dvh", background: "#0b1731", color: "#fff", padding: "32px 24px" }}>
      <h1 style={{ fontSize: 26, fontWeight: 800, marginBottom: 16 }}>Gouden lessen ({gouden.length})</h1>
      <ol style={{ display: "grid", gap: 8, paddingLeft: 24 }}>
        {gouden.map((l) => (
          <li key={l.id}>
            <Link href={`/voorbeeld/les/${l.id}?naam=Testkind`} style={{ color: "#9cc2ff", textDecoration: "underline" }}>
              {l.titel}
            </Link>
          </li>
        ))}
      </ol>
    </main>
  );
}
