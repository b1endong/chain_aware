// GHI dữ liệu contract: chuyển ví đang kết nối qua RainbowKit/wagmi thành ethers Signer.
//   const signer = useSigner();
//   const tracker = new Contract(CONTRACTS.tracker, trackerAbi, signer);
//   const tx = await tracker.submit(completion, signature); await tx.wait();
import { useMemo } from "react";
import { BrowserProvider, JsonRpcSigner } from "ethers";
import { useConnectorClient } from "wagmi";
import { CURRENT_CHAIN } from "../constants/chain";

function clientToSigner({ account, chain, transport }) {
  const provider = new BrowserProvider(transport, { chainId: chain.id, name: chain.name });
  return new JsonRpcSigner(provider, account.address);
}

/** undefined khi chưa kết nối ví hoặc ví đang ở sai mạng */
export function useSigner() {
  const { data: client } = useConnectorClient({ chainId: CURRENT_CHAIN.id });
  return useMemo(() => (client ? clientToSigner(client) : undefined), [client]);
}
