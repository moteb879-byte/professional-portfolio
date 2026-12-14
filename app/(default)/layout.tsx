import { Document, pageMetadata } from "@/components/document";
export { viewport } from "@/components/document";

export const metadata = pageMetadata("ar");
export default function Layout({ children }: { children: React.ReactNode }) {
  return <Document lang="ar">{children}</Document>;
}
