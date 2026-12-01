import { Zoom } from "@mui/material";
import { TanStackDevtools } from "@tanstack/react-devtools";
import { FormDevtoolsPanel } from "@tanstack/react-form-devtools";
import { ReactQueryDevtoolsPanel } from "@tanstack/react-query-devtools";
import { Outlet, createRootRoute, useLocation } from "@tanstack/react-router";
import { TanStackRouterDevtoolsPanel } from "@tanstack/react-router-devtools";
import * as React from "react";
import { TransitionGroup } from "react-transition-group";

export const Route = createRootRoute({
  component: RootComponent,
});

function RootComponent() {
  const location = useLocation();
  return (
    <React.Fragment>
      <TransitionGroup className="page-transition-group">
        <Zoom key={location.pathname} timeout={{ enter: 500, exit: 500 }} unmountOnExit>
          <div>
            <Outlet />
          </div>
        </Zoom>
      </TransitionGroup>
      <TanStackDevtools
        plugins={[
          {
            name: "Tanstack form",
            render: <FormDevtoolsPanel />,
            defaultOpen: true,
          },
          {
            name: "Tanstack query",
            render: <ReactQueryDevtoolsPanel />,
            defaultOpen: false,
          },
          {
            name: "Tanstack router",
            render: <TanStackRouterDevtoolsPanel />,
            defaultOpen: false,
          },
        ]}
      />
    </React.Fragment>
  );
}
