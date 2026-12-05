import { createFileRoute, Outlet, notFound } from "@tanstack/react-router";
import { findSection } from "@/lib/shop-structure";

// Keeps unknown sections off the storefront instead of rendering an empty template.
export const Route = createFileRoute("/shop/$section")({
  component: SectionLayout,
});

function SectionLayout() {
  const { section } = Route.useParams();
  if (!findSection(section)) throw notFound();
  return <Outlet />;
}
