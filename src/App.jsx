import "./App.css";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Home from "./pages/Home";
import Root from "./layouts/RootLayout";

function App() {
  const router = createBrowserRouter([
    {
      path: "/",
      element: <Root />,
      children: [
        {
          index: true,
          element: <Home/>
        },
       
      ],
    },
  ]);

  return <RouterProvider router={router} />;
}

export default App;
