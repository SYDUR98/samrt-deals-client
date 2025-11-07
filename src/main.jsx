import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";
import RootLayout from "./Components/Layout/RootLayout.jsx";
import Home from "./Components/Home/Home.jsx";
import AllProduct from "./Components/AllProducts/AllProduct.jsx";
import AuthProvider from "./Contenxt/AuthProvider.jsx";
import Register from "./Components/Reginster/Register.jsx";
import Login from "./Components/Login/Login.jsx";
import MyProduct from "./Components/AllProducts/MyProduct/MyProduct.jsx";
import MyBits from "./Components/AllProducts/MyBits/MyBits.jsx";
import PrivateRoute from "./Components/PrivateRoute/PrivateRoute.jsx";
import DetailsProduct from "./Components/AllProducts/DetailsProduct/DetailsProduct.jsx";
import CreateAProduct from "./Components/CreateAProduct/CreateAProduct.jsx";

const router = createBrowserRouter([
  {
    path: "/",
    Component: RootLayout,
    children: [
      {
        path: "/",
        index: true,
        Component: Home,
      },
      {
        path: "/allProduct",
        element: (
          <PrivateRoute>
            <AllProduct></AllProduct>
          </PrivateRoute>
        ),
      },
      {
        path: "/register",
        Component: Register,
      },
      {
        path: "/login",
        Component: Login,
      },
      {
        path: "/myproduct",
        Component: MyProduct,
      },
      {
        path: "/mybits",
        element: (
          <PrivateRoute>
            <MyBits></MyBits>
          </PrivateRoute>
        ),
      },
      {
        path: "/detailsProduct/:id",
        loader: ({ params }) =>
          fetch(`https://smart-deals-api-server-nu.vercel.app/products/${params.id}`),
        Component: DetailsProduct,
      },
      {
        path: "/createproduct",
        element: (
          <PrivateRoute>
            <CreateAProduct></CreateAProduct>
          </PrivateRoute>
        ),
      },
    ],
  },
]);

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <AuthProvider>
      <RouterProvider router={router} />
    </AuthProvider>
  </StrictMode>
);
