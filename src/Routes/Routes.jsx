import React from "react";
import { createBrowserRouter } from "react-router";
import Root from "../pages/Root/Root";
import ErrorPage from "../pages/ErrorPage/ErrorPage";
import Home from "../pages/Home/Home";
import Login from "../pages/Login";
import Register from "../pages/Register";
import Founding from "../pages/Founding";
import SearchPage from "../pages/SearchPage";
import BloodDonationRequests from "../pages/BloodDonationRequests";
import DonationRequestDetails from "../pages/DonationRequestDetails";
import BlogPage from "../pages/BlogPage";
import BlogDetails from "../pages/BlogDetails";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Root,
    errorElement: <ErrorPage></ErrorPage>,
    children: [
      {
        index: true,
        Component: Home,
      },
        {
        path: "/login",
        element: <Login></Login>,
      },
      {
        path: "/registration",
        element: <Register></Register> ,
      },
      {
        path: "/funding",
        element: <Founding />,
      },
      {
        path: "/search",
        element: <SearchPage />,
      },
      {
        path: "/donation-requests",
        element: <BloodDonationRequests />,
      },
      {
        path: "/donation-request/:id",
        element: <DonationRequestDetails />,
      },
      {
        path: "/blog",
        element: <BlogPage/>,
      },
       {
        path: "/blogs/:id",
        element: <BlogDetails/>,
      },
      {
        path: "*",
        Component: <ErrorPage></ErrorPage>,
      },
    ],
  },
]);
