import React, { useState, useEffect } from "react";
import "./App.css";
import "./index.css";

import Header from "./components/Header";
import Body from "./components/Body";
import About from "./components/About";
import Contact from "./components/Contact";
import RestaurantMenu from "./components/RestaurantMenu";
import UserContext from "./utils/UserContext";
import Cart from "./components/Cart";
import appStore from "./utils/appStore";

import { createBrowserRouter, RouterProvider, Outlet } from "react-router-dom";
import { Provider } from "react-redux";
import { ErrorBoundary } from "react-error-boundary";

// Error Fallback
const GlobalError = ({ error }) => (
  <div>
    <h2>Something went wrong!</h2>
    <pre>{error.message}</pre>
  </div>
);

const AppLayout = () => {
  const [userName, setUserName] = useState();

  useEffect(() => {
    const data = { name: "Devansh" };
    setUserName(data.name);
  }, []);

  return (
    <Provider store={appStore}>
      <UserContext.Provider value={{ loggedInUser: userName, setUserName }}>
        <div className="app">
          <Header />
          <Outlet />
        </div>
      </UserContext.Provider>
    </Provider>
  );
};

const appRouter = createBrowserRouter([
  {
    element: (
      <ErrorBoundary FallbackComponent={GlobalError}>
        <AppLayout />
      </ErrorBoundary>
    ),
    children: [
      { path: "/", element: <Body /> },
      { path: "/about", element: <About /> },
      { path: "/contact", element: <Contact /> },
      { path: "/restaurant/:resId", element: <RestaurantMenu /> },
      { path: "/cart", element: <Cart /> },
    ],
  },
]);

// ✅ Export default so main.jsx can import it
export default function App() {
  return <RouterProvider router={appRouter} />;
}
