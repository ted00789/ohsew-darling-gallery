import { createFileRoute, Outlet } from "@tanstack/react-router";

// Shared shell for every shop page; the pages themselves render in <Outlet />.
export const Route = createFileRoute("/shop")({
  component: ShopLayout,
});

function ShopLayout() {
  return <Outlet />;
}
