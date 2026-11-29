import { Link } from "react-router-dom";
import {
  ArrowRight,
  Award,
  Blocks,
  CircleCheck,
  FlaskConical,
  Target,
  Wallet,
} from "lucide-react";
import { Alert, Button, Card, StatTile } from "../components/ui";
import ModuleCard from "../components/module/ModuleCard";
import OnchainProgress from "../components/chain/OnchainProgress";
import { MODULE_COUNT } from "../constants/app";
import { isCompletedOnchain } from "../lib/format";
import { useOutletContext } from "react-router-dom";
import { useEffect } from "react";
import { api } from "../lib/axios";
import { useState } from "react";
import { Contract } from "ethers";
import { readProvider } from "../lib/ethers";
import { CONTRACTS } from "../constants/chain.js";
import { ABI } from "../constants/abi.js";

export default function Dashboard() {
  const { user } = useOutletContext();
  const [modules, setModules] = useState([]);
  const [completeMask, setCompleteMask] = useState();
  const [tokenId, setTokenId] = useState(0);

  useEffect(() => {
    async function getModules() {
      try {
        const { data } = await api.get("/modules");
        setModules(data.modules);
      } catch (error) {
        console.log(error);
      }
    }
    getModules();
  }, []);

  useEffect(() => {
    if (!user.wallet_address) return;
    async function getChainState() {
      try {
        const tracker = new Contract(
          CONTRACTS.tracker,
          ABI.tracker,
          readProvider,
        );
        const certificate = new Contract(
          CONTRACTS.certificate,
          ABI.certificate,
          readProvider,
        );
        const mask = await tracker.completeMask(user.wallet_address);
        const id = await certificate.certificateOf(user.wallet_address);
        setTokenId(Number(id));
        setCompleteMask(Number(mask));
      } catch (error) {
        console.log(error);
      }
    }
    getChainState();
  }, [user.wallet_address]);

  const hasCertificate = tokenId > 0;

  const passedCount = modules.filter((m) => m.passed).length;
  const onchainCount = modules.filter((m) =>
    isCompletedOnchain(completeMask, m.id),
  ).length;
  const scored = modules.filter((m) => m.best_score != null);
  const avgBest = scored.length
    ? Math.round(scored.reduce((s, m) => s + m.best_score, 0) / scored.length)
    : null;
  const firstName = user.username.trim().split(/\s+/).pop();

  return (
    <>
      <div className="page-header">
        <div>
          <p className="eyebrow">Tổng quan</p>
          <h1 className="page-title">Chào {firstName}</h1>
          <p className="page-subtitle">
            Hoàn thành {MODULE_COUNT} module và ghi kết quả lên blockchain để
            nhận chứng chỉ Soulbound.
          </p>
        </div>
        <Button to="/lab" variant="secondary" icon={FlaskConical}>
          Phòng thực hành
        </Button>
      </div>

      {!user.wallet_address && (
        <Alert
          tone="warning"
          title="Bạn chưa liên kết ví"
          className="mb-24"
          action={
            <Button to="/profile" size="sm" icon={Wallet}>
              Liên kết ví
            </Button>
          }
        >
          Cần liên kết ví để nhận chữ ký chứng nhận và ghi kết quả lên
          blockchain.
        </Alert>
      )}

      <div className="grid grid-4 mb-24">
        <StatTile
          icon={CircleCheck}
          tone="success"
          label="Module đã đạt"
          value={passedCount}
          suffix={`/ ${MODULE_COUNT}`}
        />
        <StatTile
          icon={Target}
          tone="neutral"
          label="Điểm cao nhất TB"
          value={avgBest ?? "—"}
          suffix={avgBest != null ? "/ 100" : undefined}
        />
        <StatTile
          icon={Blocks}
          tone="chain"
          label="Đã ghi on-chain"
          value={onchainCount}
          suffix={`/ ${MODULE_COUNT}`}
        />
        <StatTile
          icon={Award}
          tone={hasCertificate ? "success" : "neutral"}
          label="Chứng chỉ"
          value={hasCertificate ? `#${tokenId}` : "Chưa có"}
          hint={
            hasCertificate
              ? "Soulbound · đã mint"
              : `Còn ${MODULE_COUNT - onchainCount} module`
          }
        />
      </div>

      <div className="layout-aside">
        <section>
          <div className="section-row">
            <h2 className="h-section">Lộ trình học</h2>
            <span className="text-sm subtle">{modules.length} module</span>
          </div>
          <div className="stack">
            {modules.map((m) => (
              <ModuleCard key={m.id} module={m} completeMask={completeMask} />
            ))}
          </div>
        </section>

        <aside className="stack sticky-aside">
          <Card
            title="Tiến độ on-chain"
            subtitle="CompleteTracker.completeMask"
          >
            <OnchainProgress completeMask={completeMask} />
          </Card>

          <Link to="/certificate" className="card cert-teaser">
            <span className="icon-tile icon-tile-chain">
              <Award size={20} aria-hidden="true" />
            </span>
            <div className="grow">
              <div className="fw-600">Chứng chỉ Soulbound</div>
              <div className="text-sm muted">
                {hasCertificate
                  ? "Xem chứng chỉ của bạn"
                  : "Xem trước & điều kiện nhận"}
              </div>
            </div>
            <ArrowRight size={18} className="subtle" aria-hidden="true" />
          </Link>
        </aside>
      </div>
    </>
  );
}
