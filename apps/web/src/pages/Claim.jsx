import { Link, useParams, useOutletContext } from "react-router-dom";
import { ConnectButton } from "@rainbow-me/rainbowkit";
import {
  ArrowLeft,
  Award,
  Blocks,
  CircleCheck,
  Clock,
  ExternalLink,
  ShieldCheck,
  Signature,
  Wallet,
} from "lucide-react";
import {
  Address,
  Alert,
  Button,
  Card,
  CodeBlock,
  Timeline,
  TimelineItem,
} from "../components/ui";
import ModuleStepper from "../components/module/ModuleStepper";
import OnchainProgress from "../components/chain/OnchainProgress";
import { ATTESTATION_TTL_MIN, MODULE_COUNT } from "../constants/app";
import {
  CONTRACTS,
  CURRENT_CHAIN,
  EIP712_DOMAIN,
  explorerAddressUrl,
  explorerTxUrl,
} from "../constants/chain";
import { useSigner } from "../hooks/useSigner";
import {
  formatCountdown,
  formatDateTime,
  moduleCode,
  shortHash,
} from "../lib/format";
import { useState, useEffect } from "react";
import { api } from "../lib/axios";
import { getErrorMessage } from "../constants/errors";
import { Contract } from "ethers";
import { readProvider } from "../lib/ethers";
import { ABI } from "../constants/abi";

/**
 * Luồng: kiểm tra điều kiện → POST /attestation (nhận chữ ký EIP-712) → ví gọi CompleteTracker.submit(c, sig)
 * status: "idle" | "issued" | "pending" | "confirmed" | "error"
 */
export default function Claim() {
  const { moduleId } = useParams();
  const { user } = useOutletContext();
  const [status, setStatus] = useState("idle");
  const [error, setError] = useState(null);
  const [module, setModule] = useState(null);
  const [modules, setModules] = useState([]);
  const [txHash, setTxHash] = useState(null);
  const [secondsLeft, setSecondsLeft] = useState(0);
  const [completeMask, setCompleteMask] = useState(0);
  const [attestation, setAttestation] = useState(null);
  const [requesting, setRequesting] = useState(false);
  const signer = useSigner(); // ghi on-chain cần ví (undefined khi chưa kết nối / sai mạng)

  useEffect(() => {
    async function load() {
      try {
        const [detail, list] = await Promise.all([
          api.get(`/modules/${moduleId}`),
          api.get("/modules"),
        ]);
        setModule(detail.data.module);
        setModules(list.data.modules);
      } catch (err) {
        setError(getErrorMessage(err.response?.data?.error));
      }
    }
    load();
  }, [moduleId]);

  // Đọc tiến độ on-chain (không cần kết nối ví)
  useEffect(() => {
    if (!user.wallet_address) return;
    async function loadMask() {
      try {
        const tracker = new Contract(CONTRACTS.tracker, ABI.tracker, readProvider);
        setCompleteMask(Number(await tracker.completeMask(user.wallet_address)));
      } catch (err) {
        console.log(err);
      }
    }
    loadMask();
  }, [user.wallet_address]);

  // Đếm ngược hạn chữ ký
  useEffect(() => {
    if (!attestation) return;
    const deadline = Number(attestation.completion.deadline);
    function tick() {
      setSecondsLeft(Math.max(0, deadline - Math.floor(Date.now() / 1000)));
    }
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, [attestation]);

  async function handleRequestAttestation() {
    setError(null);
    setRequesting(true);
    try {
      const { data } = await api.post(`/modules/${moduleId}/attestation`);
      setAttestation(data);
      setTxHash(null);
      setStatus("issued");
    } catch (err) {
      setError(getErrorMessage(err.response?.data?.error));
    } finally {
      setRequesting(false);
    }
  }

  async function handleSubmitOnchain() {
    if (!signer || !attestation) return;
    setError(null);
    setTxHash(null);
    setStatus("pending");
    try {
      const tracker = new Contract(CONTRACTS.tracker, ABI.tracker, signer);
      const { completion, signature } = attestation;
      const tx = await tracker.submit(completion, signature);
      setTxHash(tx.hash);
      await tx.wait();
      // bật bit của module vừa ghi (ví gửi có thể khác learner, mask vẫn thuộc learner)
      setCompleteMask((mask) => mask | (1 << Number(completion.moduleId)));
      setStatus("confirmed");
    } catch (err) {
      console.log(err);
      setError(getErrorMessage(err.revert?.name ?? err.code));
      setStatus(err.code === "ACTION_REJECTED" ? "issued" : "error");
    }
  }

  // Chờ dữ liệu — đặt sau tất cả hook
  if (!module) {
    return error ? <Alert tone="danger">{error}</Alert> : <p>Đang tải...</p>;
  }

  const progress = modules.find((m) => m.id === module.id);
  const expired = Boolean(attestation) && secondsLeft === 0;
  const willMintCertificate =
    (completeMask | (1 << module.id)) === (1 << MODULE_COUNT) - 1;
  const walletOk = Boolean(user.wallet_address);
  const quizOk = Boolean(progress?.passed);
  const step = { idle: 1, issued: 2, pending: 2, confirmed: 3, error: 2 }[
    status
  ];
  const itemStatus = (i) =>
    i < step
      ? "done"
      : i === step
        ? status === "error"
          ? "error"
          : "current"
        : "upcoming";

  return (
    <>
      <Link to={`/modules/${module.id}/result`} className="back-link">
        <ArrowLeft size={16} aria-hidden="true" /> Quay lại kết quả
      </Link>

      <div className="page-header">
        <div>
          <p className="eyebrow">
            Chứng nhận on-chain · Module {moduleCode(module.id)}
          </p>
          <h1 className="page-title">{module.title}</h1>
          <p className="page-subtitle">
            Hệ thống ký xác nhận điểm của bạn theo chuẩn EIP-712, sau đó chính
            ví của bạn gửi chứng nhận lên contract CompleteTracker.
          </p>
        </div>
      </div>

      <ModuleStepper
        current={status === "confirmed" ? 4 : status === "idle" ? 2 : 3}
      />

      <div className="layout-aside mt-24">
        <Card padded={false}>
          <div className="card-body claim-body">
            <Timeline>
              {/* B0 — điều kiện */}
              <TimelineItem
                index={1}
                status={walletOk && quizOk ? "done" : "error"}
                title="Kiểm tra điều kiện"
              >
                <ul className="check-list">
                  <li className={walletOk ? "ok" : "bad"}>
                    <Wallet size={16} aria-hidden="true" />
                    <span>
                      Ví đã liên kết{" "}
                      {walletOk ? (
                        <Address value={user.wallet_address} />
                      ) : (
                        <Link to="/profile">— liên kết ngay</Link>
                      )}
                    </span>
                  </li>
                  <li className={quizOk ? "ok" : "bad"}>
                    <CircleCheck size={16} aria-hidden="true" />
                    <span>
                      Đã đạt bài kiểm tra · điểm cao nhất{" "}
                      <strong>{progress?.best_score ?? "—"}</strong>
                    </span>
                  </li>
                </ul>
              </TimelineItem>

              {/* B1 — xin chữ ký */}
              <TimelineItem
                index={2}
                status={itemStatus(1)}
                title="Nhận chữ ký chứng nhận"
                description={`Attester ký dữ liệu Completion cho ví của bạn. Chữ ký có hiệu lực ${ATTESTATION_TTL_MIN} phút.`}
              >
                {!attestation ? (
                  <>
                    {error && <Alert tone="danger">{error}</Alert>}
                    <div>
                      <Button
                        icon={Signature}
                        onClick={handleRequestAttestation}
                        disabled={!walletOk || !quizOk}
                        loading={requesting}
                      >
                        Yêu cầu chữ ký
                      </Button>
                    </div>
                  </>
                ) : (
                  <>
                    <div className="completion">
                      <div className="completion-head">
                        <span className="mono">Completion</span>
                        <span
                          className={`countdown ${secondsLeft < 120 ? "is-urgent" : ""}`}
                        >
                          <Clock size={14} aria-hidden="true" />
                          Còn {formatCountdown(secondsLeft)}
                        </span>
                      </div>
                      <dl className="kv completion-kv">
                        <dt>learner</dt>
                        <dd className="mono">
                          {attestation.completion.learner}
                        </dd>
                        <dt>moduleId</dt>
                        <dd className="mono">
                          {attestation.completion.moduleId}
                        </dd>
                        <dt>score</dt>
                        <dd className="mono">{attestation.completion.score}</dd>
                        <dt>nonce</dt>
                        <dd
                          className="mono"
                          title={attestation.completion.nonce}
                        >
                          {shortHash(attestation.completion.nonce, 10)}
                        </dd>
                        <dt>deadline</dt>
                        <dd className="mono">
                          {attestation.completion.deadline}{" "}
                          <span className="subtle">
                            (
                            {formatDateTime(
                              Number(attestation.completion.deadline),
                            )}
                            )
                          </span>
                        </dd>
                      </dl>
                    </div>
                    <CodeBlock
                      label="signature"
                      value={attestation.signature}
                    />
                  </>
                )}
              </TimelineItem>

              {/* B2 — gửi giao dịch */}
              <TimelineItem
                index={3}
                status={itemStatus(2)}
                title="Ghi lên blockchain"
                description="Ví của bạn gọi CompleteTracker.submit(completion, signature). Giao dịch tốn một ít phí gas."
              >
                {step >= 2 && (
                  <>
                    <div className="sign-check">
                      <div className="sign-check-head">
                        <ShieldCheck size={16} aria-hidden="true" />
                        Kiểm tra trước khi xác nhận trong ví
                      </div>
                      <dl className="kv">
                        <dt>Mạng</dt>
                        <dd>
                          {CURRENT_CHAIN.name}{" "}
                          <span className="subtle mono">
                            (chainId {EIP712_DOMAIN.chainId})
                          </span>
                        </dd>
                        <dt>Contract</dt>
                        <dd>
                          <Address
                            value={CONTRACTS.tracker}
                            chars={6}
                            explorerUrl={explorerAddressUrl(CONTRACTS.tracker)}
                          />
                        </dd>
                        <dt>Hàm</dt>
                        <dd className="mono">submit(Completion, bytes)</dd>
                        <dt>Domain</dt>
                        <dd className="mono">
                          {EIP712_DOMAIN.name} · v{EIP712_DOMAIN.version}
                        </dd>
                      </dl>
                      <p className="text-xs subtle">
                        Ví gửi giao dịch chỉ trả phí gas — chứng nhận luôn được
                        ghi cho <span className="mono">learner</span>. Giao dịch
                        không cấp quyền chi tiêu token nào: nếu ví hiển thị
                        approve / setApprovalForAll, hãy từ chối.
                      </p>
                    </div>

                    {status === "pending" && (
                      <Alert
                        tone="info"
                        icon={Blocks}
                        title="Đang chờ xác nhận giao dịch…"
                      >
                        {txHash ? (
                          <>
                            Tx: <span className="mono">{shortHash(txHash, 8)}</span>
                          </>
                        ) : (
                          "Xác nhận giao dịch trong ví của bạn."
                        )}
                      </Alert>
                    )}
                    {error && <Alert tone="danger">{error}</Alert>}

                    {status !== "confirmed" && (
                      <div className="row">
                        {signer ? (
                          <Button
                            variant="chain"
                            icon={Blocks}
                            onClick={handleSubmitOnchain}
                            loading={status === "pending"}
                            disabled={expired}
                          >
                            {status === "pending"
                              ? "Đang gửi giao dịch"
                              : "Gửi lên blockchain"}
                          </Button>
                        ) : (
                          <ConnectButton
                            label="Kết nối ví để gửi giao dịch"
                            showBalance={false}
                          />
                        )}
                        {status !== "pending" && (status === "error" || expired) && (
                          <Button
                            variant="secondary"
                            icon={Signature}
                            onClick={handleRequestAttestation}
                            loading={requesting}
                          >
                            Yêu cầu chữ ký mới
                          </Button>
                        )}
                      </div>
                    )}
                  </>
                )}
              </TimelineItem>

              {/* B3 — hoàn tất */}
              <TimelineItem
                index={4}
                status={status === "confirmed" ? "done" : "upcoming"}
                title="Hoàn tất"
              >
                {status === "confirmed" && (
                  <>
                    <Alert
                      tone="success"
                      title={`Module ${moduleCode(module.id)} đã được ghi on-chain`}
                    >
                      Sự kiện <span className="mono">CompletionSubmitted</span>{" "}
                      đã được phát.{" "}
                      {explorerTxUrl(txHash) && (
                        <a
                          href={explorerTxUrl(txHash)}
                          target="_blank"
                          rel="noreferrer"
                        >
                          Xem giao dịch <ExternalLink size={12} />
                        </a>
                      )}
                    </Alert>
                    {willMintCertificate && (
                      <Alert
                        tone="chain"
                        icon={Award}
                        title="Bạn đã nhận chứng chỉ Soulbound!"
                        action={
                          <Button to="/certificate" size="sm" variant="chain">
                            Xem chứng chỉ
                          </Button>
                        }
                      >
                        Hoàn thành đủ {MODULE_COUNT} module — chứng chỉ đã được
                        mint vào ví của bạn.
                      </Alert>
                    )}
                  </>
                )}
              </TimelineItem>
            </Timeline>
          </div>
        </Card>

        <aside className="stack sticky-aside">
          <Card title="Tiến độ on-chain">
            <OnchainProgress completeMask={completeMask} />
          </Card>
          <Card title="Vì sao cần bước này?">
            <ul className="check-list text-sm muted">
              <li>
                <Signature size={16} aria-hidden="true" />
                <span>
                  Chữ ký EIP-712 chứng minh điểm số do ChainAware xác nhận,
                  không thể tự sửa.
                </span>
              </li>
              <li>
                <Clock size={16} aria-hidden="true" />
                <span>
                  Mỗi chữ ký có nonce dùng một lần và hạn {ATTESTATION_TTL_MIN}{" "}
                  phút, chống dùng lại.
                </span>
              </li>
              <li>
                <Award size={16} aria-hidden="true" />
                <span>
                  Đủ {MODULE_COUNT} module, contract tự động mint chứng chỉ
                  Soulbound cho ví của bạn.
                </span>
              </li>
            </ul>
          </Card>
        </aside>
      </div>
    </>
  );
}
