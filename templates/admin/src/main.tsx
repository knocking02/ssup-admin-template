import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { CommonProvider } from "@kosme/common/providers";
import { createAppQueryClient } from "@kosme/common/api";
import { menuApi } from "./api";
import App from "./App.tsx";
import "@kosme/common/style.css";

const queryClient = createAppQueryClient();

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <CommonProvider
      queryClient={queryClient}
      menuApi={menuApi}
      userId="test-user"
    >
      <App />
    </CommonProvider>
  </StrictMode>,
);
