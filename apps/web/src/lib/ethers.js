// ĐỌC dữ liệu contract: ethers + RPC, không cần ví.
//   const tracker = new Contract(CONTRACTS.tracker, trackerAbi, readProvider);
//   const mask = await tracker.completeMask(address);
// GHI dữ liệu: dùng signer từ hooks/useSigner.js (cần ví và tốn gas).
import { JsonRpcProvider } from "ethers";
import { CURRENT_CHAIN, RPC_URL } from "../constants/chain";

export const readProvider = new JsonRpcProvider(RPC_URL, CURRENT_CHAIN.id, { staticNetwork: true });
