// Cấu hình chain & địa chỉ contract — xem apps/web/.env.example.
// Định nghĩa chain lấy từ viem (tên, RPC, explorer) để wagmi, RainbowKit và ethers dùng chung một nguồn.
import { anvil, saigon } from "viem/chains";

const SUPPORTED_CHAINS = { [saigon.id]: saigon, [anvil.id]: anvil };

/** Chain duy nhất của ứng dụng. Ví ở mạng khác → ConnectButton hiện nút "Sai mạng" để chuyển. */
export const CURRENT_CHAIN = SUPPORTED_CHAINS[Number(import.meta.env.VITE_CHAIN_ID)] ?? saigon;

/** RPC dùng chung cho wagmi (transport) và ethers (đọc dữ liệu không cần ví) */
export const RPC_URL = import.meta.env.VITE_RPC_URL || CURRENT_CHAIN.rpcUrls.default.http[0];

// Lấy từ log của script/Deploy.s.sol. Giá trị mặc định chỉ để hiển thị mẫu.
export const CONTRACTS = {
  tracker: import.meta.env.VITE_TRACKER_ADDRESS || "0x5FbDB2315678afecb367f032d93F642f64180aa3",
  certificate: import.meta.env.VITE_CERTIFICATE_ADDRESS || "0xa16E02E87b7454126E5E10d957A927A7F5B5d2be",
  token: import.meta.env.VITE_TOKEN_ADDRESS || "0xe7f1725E7734CE288F8367e1Bb143E90bb3F0512",
  sink: import.meta.env.VITE_SINK_ADDRESS || "0x9fE46736679d2D9a65F0992F2272dE9f3c7fa6e0",
};

// EIP-712 domain — khớp apps/api/src/attestation.js và CompleteTracker (EIP712("ChainAware", "1"))
export const EIP712_DOMAIN = {
  name: "ChainAware",
  version: "1",
  chainId: CURRENT_CHAIN.id,
  verifyingContract: CONTRACTS.tracker,
};

const EXPLORER_URL = CURRENT_CHAIN.blockExplorers?.default.url;

export function explorerTxUrl(hash) {
  return EXPLORER_URL ? `${EXPLORER_URL}/tx/${hash}` : null;
}

export function explorerAddressUrl(address) {
  return EXPLORER_URL ? `${EXPLORER_URL}/address/${address}` : null;
}
