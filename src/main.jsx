import React from "react";
import ReactDOM from "react-dom/client";
import "./index.css";
import { RouterProvider } from "react-router-dom";
import { Toaster } from "react-hot-toast";
import { router } from "./Routes/Routes";
import AuthProvider from "./provider/AuthProvider";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import Loader from "./components/Shared/ui/Loader";

const queryClient = new QueryClient({
  defaultOptions: {
    queries: { staleTime: 5 * 60 * 1000, retry: 1, refetchOnWindowFocus: false },
  },
});

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <AuthProvider>
      <QueryClientProvider client={queryClient}>
        <RouterProvider router={router} fallbackElement={<Loader />} />
        <Toaster
          position="top-center"
          toastOptions={{
            style: {
              background: "#171717",
              color: "#fff",
              border: "1px solid rgb(255 255 255 / 0.15)",
            },
            success: { iconTheme: { primary: "#FFED00", secondary: "#000" } },
          }}
        />
      </QueryClientProvider>
    </AuthProvider>
  </React.StrictMode>
);
