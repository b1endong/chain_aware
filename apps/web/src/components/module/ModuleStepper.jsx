import { Check } from "lucide-react";

const MODULE_STEPS = ["Bài học", "Kiểm tra", "Nhận chữ ký", "Ghi on-chain"];

/** Thanh tiến trình chung cho các trang của một module. current: 0..3 (4 = hoàn tất) */
export default function ModuleStepper({ current }) {
  return (
    <div className="card module-stepper">
      <ol className="stepper">
        {MODULE_STEPS.map((label, i) => {
          const state = i < current ? "is-done" : i === current ? "is-current" : "";
          return (
            <li key={label} className={`stepper-item ${state}`} aria-current={i === current ? "step" : undefined}>
              <span className="stepper-dot">{i < current ? <Check size={14} strokeWidth={3} /> : i + 1}</span>
              <span className="stepper-label">{label}</span>
              {i < MODULE_STEPS.length - 1 && <span className="stepper-line" aria-hidden="true" />}
            </li>
          );
        })}
      </ol>
    </div>
  );
}
