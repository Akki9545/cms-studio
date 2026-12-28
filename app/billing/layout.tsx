import type { Metadata } from "next";

/**
 * /billing is an unlisted internal tool: never indexed, never followed.
 */
export const metadata: Metadata = {
  robots: {
    index: false,
    follow: false,
  },
};

export default function BillingLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return children;
}
