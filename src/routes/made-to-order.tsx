import { createFileRoute, Outlet } from "@tanstack/react-router";

// Shared shell for Inspo Gallery and the Interest/Idea Form.
export const Route = createFileRoute("/made-to-order")({
  component: MadeToOrderLayout,
});

function MadeToOrderLayout() {
  return <Outlet />;
}
