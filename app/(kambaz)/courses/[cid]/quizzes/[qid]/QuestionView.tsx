import { FaCheck, FaTimes } from "react-icons/fa";
import type { Question } from "../client";

export default function QuestionView({
  index,
  question,
  answer,
  onAnswer,
  correct,
}: {
  index: number;
  question: Question;
  answer: string;
  onAnswer?: (answer: string) => void;
  correct?: boolean;
}) {
  const disabled = !onAnswer;
  const border =
    correct === undefined ? "border-neutral-300" : correct ? "border-green-600" : "border-red-600";
  return (
    <div className={`wd-question-view mb-4 rounded border-2 bg-white ${border}`}>
      <div className="flex items-center justify-between bg-neutral-100 px-3 py-2">
        <b className="flex items-center gap-2">
          {correct === true && <FaCheck className="text-green-600" />}
          {correct === false && <FaTimes className="text-red-600" />}
          Question {index + 1}
        </b>
        <span>{question.points} pts</span>
      </div>
      <div className="p-3">
        <div className="mb-3" dangerouslySetInnerHTML={{ __html: question.question }} />
        {question.type === "MC" &&
          question.choices.map((choice, i) => (
            <label key={i} className="mb-1 flex items-center gap-2 border-t py-2">
              <input
                type="radio"
                name={`q-${question._id}`}
                disabled={disabled}
                checked={answer === String(i)}
                onChange={() => onAnswer?.(String(i))}
              />
              {choice.text}
            </label>
          ))}
        {question.type === "TF" &&
          ["true", "false"].map((value) => (
            <label key={value} className="mb-1 flex items-center gap-2 border-t py-2">
              <input
                type="radio"
                name={`q-${question._id}`}
                disabled={disabled}
                checked={answer === value}
                onChange={() => onAnswer?.(value)}
              />
              {value === "true" ? "True" : "False"}
            </label>
          ))}
        {question.type === "FILL" && (
          <input
            className="rounded border border-neutral-300 px-3 py-2"
            disabled={disabled}
            value={answer}
            onChange={(e) => onAnswer?.(e.target.value)}
          />
        )}
      </div>
    </div>
  );
}
