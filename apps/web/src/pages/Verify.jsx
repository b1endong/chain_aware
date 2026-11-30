import { useEffect, useState } from "react";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import { Contract, getAddress, isAddress } from "ethers";
import { CircleX, Search } from "lucide-react";
import { Address, Alert, Button, Card, TextField } from "../components/ui";
import CertificateCard from "../components/chain/CertificateCard";
import OnchainProgress from "../components/chain/OnchainProgress";
import { ABI } from "../constants/abi";
import { CONTRACTS, CURRENT_CHAIN, explorerAddressUrl } from "../constants/chain";
import { readProvider } from "../lib/ethers";
import { formatDateTime, shortAddress } from "../lib/format";

/** Đọc thẳng từ blockchain. query là địa chỉ ví hoặc token ID */
async function lookup(query) {
  const certificate = new Contract(CONTRACTS.certificate, ABI.certificate, readProvider);
  const tracker = new Contract(CONTRACTS.tracker, ABI.tracker, readProvider);
  let address;
  let tokenId;

  if (/^\d+$/.test(query)) {
    tokenId = BigInt(query);
    // ownerOf() revert với token chưa mint → kiểm tra khoảng trước
    if (tokenId === 0n || tokenId > (await certificate.totalSupply())) return { status: "no_token" };
    address = await certificate.ownerOf(tokenId);
  } else {
    if (!isAddress(query)) return { status: "invalid" };
    address = getAddress(query);
    tokenId = await certificate.certificateOf(address);
  }

  const mask = Number(await tracker.completeMask(address));
  if (tokenId === 0n) return { status: "none", address, mask };

  const [issuedAt, locked] = await Promise.all([certificate.issuedAt(tokenId), certificate.locked(tokenId)]);
  return { status: "valid", address, mask, locked, tokenId: Number(tokenId), issuedAt: Number(issuedAt) };
}

function CopyableAddress({ value }) {
  return (
    <Address value={value} full explorerUrl={explorerAddressUrl(value)} onCopy={() => navigator.clipboard.writeText(value)} />
  );
}

function VerifyResult({ query }) {
  const [result, setResult] = useState({ status: "loading" });

  useEffect(() => {
    let ignore = false;
    lookup(query)
      .then((data) => {
        if (!ignore) setResult(data);
      })
      .catch((err) => {
        console.log(err);
        if (!ignore) setResult({ status: "error" });
      });
    return () => {
      ignore = true;
    };
  }, [query]);

  const { status, address, tokenId, issuedAt, locked, mask } = result;

  if (status === "loading") return <p className="muted">Đang đọc dữ liệu từ blockchain…</p>;

  if (status === "invalid") {
    return (
      <Alert tone="warning" title="Không đúng định dạng">
        Nhập địa chỉ ví (0x kèm 40 ký tự hex, đúng chữ hoa/thường) hoặc số token ID.
      </Alert>
    );
  }

  // Lỗi đọc dữ liệu phải tách khỏi "không có chứng chỉ" để không kết luận nhầm
  if (status === "error") {
    return (
      <Alert tone="danger" title="Chưa xác minh được">
        Không đọc được dữ liệu trên {CURRENT_CHAIN.name}. Đây chưa phải kết luận chứng chỉ không tồn tại — hãy thử lại sau.
      </Alert>
    );
  }

  if (status === "no_token") {
    return (
      <Alert tone="warning" icon={CircleX} title={`Không có chứng chỉ #${query}`}>
        Contract chưa từng cấp token ID này.
      </Alert>
    );
  }

  if (status === "none") {
    return (
      <>
        <Alert tone="warning" icon={CircleX} title="Ví này chưa có chứng chỉ">
          <span className="mono">{shortAddress(address, 6)}</span> chưa được cấp chứng chỉ ChainAware trên {CURRENT_CHAIN.name}.
        </Alert>
        <Card title="Tiến độ on-chain của ví">
          <OnchainProgress completeMask={mask} />
        </Card>
      </>
    );
  }

  return (
    <>
      <Alert tone="success" title={`Chứng chỉ #${tokenId} hợp lệ`}>
        Được cấp ngày {formatDateTime(issuedAt)} trên {CURRENT_CHAIN.name}.
      </Alert>

      <CertificateCard recipient={shortAddress(address, 6)} address={address} tokenId={tokenId} issuedAt={issuedAt} />

      <Card title="Dữ liệu on-chain">
        <dl className="kv">
          <dt>Chủ sở hữu</dt>
          <dd>
            <CopyableAddress value={address} />
          </dd>
          <dt>Contract</dt>
          <dd>
            <CopyableAddress value={CONTRACTS.certificate} />
          </dd>
          <dt>Mạng</dt>
          <dd>
            {CURRENT_CHAIN.name} <span className="subtle mono">(chainId {CURRENT_CHAIN.id})</span>
          </dd>
          <dt>Chuyển nhượng</dt>
          <dd>{locked ? "Bị khoá vĩnh viễn (ERC-5192)" : "Không bị khoá"}</dd>
        </dl>
        <p className="text-sm muted mt-12">
          Chứng chỉ gắn với ví, không chứa tên người. Để chắc người đưa link là chủ chứng chỉ, hãy yêu cầu họ ký một thông điệp
          bằng ví này.
        </p>
      </Card>
    </>
  );
}

/** Trang công khai: ai cũng xác minh được chứng chỉ, không cần đăng nhập hay kết nối ví */
export default function Verify() {
  const { query = "" } = useParams();
  const { key } = useLocation(); // đổi sau mỗi lần submit → đọc lại, kể cả khi nhập lại giá trị cũ
  const navigate = useNavigate();

  function handleSubmit(e) {
    e.preventDefault();
    const value = new FormData(e.currentTarget).get("query").trim();
    navigate(value ? `/verify/${encodeURIComponent(value)}` : "/verify");
  }

  return (
    <div className="container app-main verify">
      <div className="page-header">
        <div>
          <p className="eyebrow">Xác minh công khai</p>
          <h1 className="page-title">Xác minh chứng chỉ</h1>
          <p className="page-subtitle">
            Kiểm tra chứng chỉ Soulbound trực tiếp từ blockchain. Không cần tài khoản hay kết nối ví.
          </p>
        </div>
      </div>

      <Card>
        <form className="verify-form" onSubmit={handleSubmit}>
          <TextField
            key={query}
            name="query"
            label="Địa chỉ ví hoặc token ID"
            placeholder="0x… hoặc 1"
            defaultValue={query}
            autoComplete="off"
            spellCheck={false}
          />
          <Button type="submit" icon={Search}>
            Xác minh
          </Button>
        </form>
      </Card>

      <div className="stack mt-24" style={{ "--gap": "20px" }} aria-live="polite">
        {query && <VerifyResult key={key} query={query} />}
      </div>
    </div>
  );
}
