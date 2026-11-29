import "@rainbow-me/rainbowkit/styles.css";
import { RainbowKitProvider, darkTheme, lightTheme } from "@rainbow-me/rainbowkit";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { WagmiProvider } from "wagmi";
import { wagmiConfig } from "../lib/wagmi";

const queryClient = new QueryClient();

// Màu & font khớp styles/tokens.css; tự đổi sáng/tối theo hệ điều hành như phần còn lại của trang
const FONT = '"Be Vietnam Pro", system-ui, sans-serif';
const RAINBOW_THEME = {
  lightMode: { ...lightTheme({ accentColor: "#2f5bea", borderRadius: "medium" }), fonts: { body: FONT } },
  darkMode: { ...darkTheme({ accentColor: "#4d71f2", borderRadius: "medium" }), fonts: { body: FONT } },
};

export default function Web3Provider({ children }) {
  return (
    <WagmiProvider config={wagmiConfig}>
      <QueryClientProvider client={queryClient}>
        <RainbowKitProvider theme={RAINBOW_THEME} locale="vi-VN" modalSize="compact">
          {children}
        </RainbowKitProvider>
      </QueryClientProvider>
    </WagmiProvider>
  );
}
