import { Link, useNavigate, useParams } from "react-router-dom";
import { ArrowLeft, Info, Send } from "lucide-react";
import { Alert, Button, ProgressBar } from "../components/ui";
import ModuleStepper from "../components/module/ModuleStepper";
import { PASS_SCORE } from "../constants/app";
import { moduleCode } from "../lib/format";
import { mockGetModule } from "../mocks/data";
import { useState, useEffect } from "react";
import { api } from "../lib/axios";
import { getErrorMessage } from "../constants/errors";

const LETTERS = ["A", "B", "C", "D", "E", "F"];

export default function Quiz() {
  const navigate = useNavigate()
  const { moduleId } = useParams();
  const [module, setModule] = useState([]);
  const [questions, setQuestions] = useState([]);
  const [answers, setAnswers] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState(null);
  useEffect(() => {
    async function getModules() {
      try {
        const { data } = await api.get(`/modules/${moduleId}`);
        setModule(data.module);
        setQuestions(data.questions);
      } catch (error) {
        setError(getErrorMessage(error.response?.data?.error));
      }
    }
    getModules();
  }, []);

  const answeredCount = Object.keys(answers).length;
  const payload = Object.entries(answers).map(([question_id, option_id]) => ({
    question_id,
    option_id,
  }));
  console.log(payload)

  async function handleSubmit(e) {
    e.preventDefault();
    setError(null);
    setSubmitting(true);

    try {
      const {data} = await api.post(`/modules/${moduleId}/quiz`, {answers: payload})
      navigate(`/modules/${moduleId}/result`, { state: { module, result: data, questions } })
      console.log(data)
    } catch (error) {
      setError(getErrorMessage(error.response?.data?.error)); 
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <>
      <Link to={`/modules/${module.id}`} className="back-link">
        <ArrowLeft size={16} aria-hidden="true" /> Quay lại bài học
      </Link>

      <div className="page-header">
        <div>
          <p className="eyebrow">
            Bài kiểm tra · Module {moduleCode(module.id)}
          </p>
          <h1 className="page-title">{module.title}</h1>
          <p className="page-subtitle">
            {questions.length} câu hỏi · Mỗi câu chỉ có một đáp án đúng · Đạt từ{" "}
            {PASS_SCORE}/100 điểm. Câu bỏ trống được tính là sai.
          </p>
        </div>
      </div>

      <ModuleStepper current={1} />

      <form className="quiz mt-24" onSubmit={handleSubmit}>
        <Alert tone="info" icon={Info}>
          Hãy đọc kỹ từng tình huống. Bạn có thể làm lại bao nhiêu lần tuỳ ý —
          hệ thống ghi nhận điểm cao nhất.
        </Alert>

        {questions.map((q, qi) => (
          <fieldset
            key={q.id}
            className="card quiz-question"
            id={`q-${qi + 1}`}
          >
            <legend className="sr-only">Câu {qi + 1}</legend>
            <div className="quiz-q-head">
              <span className="quiz-q-num">
                Câu {qi + 1}
                <span className="subtle">/{questions.length}</span>
              </span>
            </div>
            <p className="quiz-prompt">{q.prompt}</p>
            <div className="options">
              {q.options.map((o, oi) => (
                <label key={o.id} className="option">
                  <input
                    type="radio"
                    name={q.id}
                    value={o.id}
                    checked={answers[q.id] === o.id}
                    onChange={() =>
                      setAnswers((prev) => ({ ...prev, [q.id]: o.id }))
                    }
                  />
                  <span className="option-letter">{LETTERS[oi]}</span>
                  <span className="option-label">{o.label}</span>
                </label>
              ))}
            </div>
          </fieldset>
        ))}

        {error && <Alert tone="danger">{error}</Alert>}

        <div className="quiz-bar">
          <div className="quiz-bar-progress">
            <div className="row row-between text-sm">
              <span>
                Đã trả lời <strong>{answeredCount}</strong>/{questions.length}
              </span>
              <span className="subtle">
                {questions.length - answeredCount} câu còn trống
              </span>
            </div>
            <ProgressBar
              value={answeredCount}
              max={questions.length}
              size="sm"
              label="Tiến độ trả lời"
            />
          </div>
          {questions.length == answeredCount && (
            <Button type="submit" icon={Send} loading={submitting}>
              Nộp bài
            </Button>
          )}
        </div>
      </form>
    </>
  );
}
