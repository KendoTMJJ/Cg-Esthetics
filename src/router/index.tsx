import { createBrowserRouter } from "react-router-dom";
import RootLayout from "../layouts/RootLayout";
import {
  AboutPages,
  ContactUsPages,
  HomePages,
  ServicesPages,
} from "../components/pages";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <RootLayout />,
    children: [
      {
        index: true,
        element: <HomePages />,
      },
      {
        path: "about",
        element: <AboutPages />,
      },
      {
        path: "services",
        element: <ServicesPages />,
      },
      {
        path: "contact",
        element: <ContactUsPages />,
      },
    ],
  },
]);
