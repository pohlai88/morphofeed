import { createBrowserRouter } from "react-router-dom";
import { AppShell } from "@/components/layout/app-shell";
import { DocumentedSciencePage } from "@/features/documented-science/pages/documented-science-page";
import { HomePage } from "@/features/home/pages/home-page";
import { ProductIndexPage } from "@/features/product/pages/product-index-page";
import { ProductPage } from "@/features/product/pages/product-page";
import { NotFoundPage } from "@/features/system/pages/not-found-page";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <AppShell />,
    children: [
      {
        index: true,
        element: <HomePage />,
      },
      {
        path: "documented-science",
        element: <DocumentedSciencePage />,
      },
      {
        path: "products",
        element: <ProductIndexPage />,
      },
      {
        path: "products/:slug",
        element: <ProductPage />,
      },
    ],
  },
  {
    path: "*",
    element: <NotFoundPage />,
  },
]);
