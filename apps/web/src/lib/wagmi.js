// Cấu hình wagmi cho RainbowKit — chỉ lo phần KẾT NỐI ví.
// Đọc/ghi contract dùng ethers: readProvider (lib/ethers.js) và useSigner (hooks/useSigner.js).
import { getDefaultConfig } from "@rainbow-me/rainbowkit";
import { injectedWallet, metaMaskWallet, roninWallet, walletConnectWallet } from "@rainbow-me/rainbowkit/wallets";
import { http } from "wagmi";
import { CURRENT_CHAIN, RPC_URL } from "../constants/chain";

export const wagmiConfig = getDefaultConfig({
  appName: "ChainAware",
  // Tạo miễn phí tại https://cloud.reown.com — "YOUR_PROJECT_ID" chỉ dùng được khi phát triển
  projectId: import.meta.env.VITE_WALLETCONNECT_PROJECT_ID || "YOUR_PROJECT_ID",
  chains: [CURRENT_CHAIN],
  transports: { [CURRENT_CHAIN.id]: http(RPC_URL) },
  wallets: [
    {
      groupName: "Ví được hỗ trợ",
      wallets: [roninWallet, metaMaskWallet, injectedWallet, walletConnectWallet],
    },
  ],
});
