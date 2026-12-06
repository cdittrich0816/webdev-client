"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import "react-quill-new/dist/quill.snow.css";
import { FaPencilAlt, FaTrash } from "react-icons/fa";
import type { Question } from "../../client";

const ReactQuill = dynamic(() => import("react-quill-new"), { ssr: false });
const input = "rounded border border-neutral-300 px-3 py-2";
const TYPES = {
  MC: "Multiple Choice",
  TF: "True/False",
  FILL: "Fill in the Blank",
};

export default function QuestionEditor({
  index,
  question,
  startEditing,
  onSave,
  onDelete,
}: {
  index: number;
  question: Question;
  startEditing: boolean;
  onSave: (question: Question) => void;
  onDelete: () => void;
}) {
  const [editing, setEditing] = useState(startEditing);
  const [draft, setDraft] = useState<Question>(question);

  if (!editing) {
    return (
      <div className="wd-question mb-4 rounded border border-neutral-300 bg-white">
        <div className="flex items-center justify-between bg-neutral-100 px-3 py-2">
          <b>
            Question {index + 1}: {question.title}
          </b>
          <span className="flex items-center gap-3">
            {question.points} pts
            <FaPencilAlt
              className="cursor-pointer text-blue-600"
              title="Edit"
              onClick={() => setEditing(true)}
            />
            <FaTrash className="cursor-pointer text-red-600" title="Delete" onClick={onDelete} />
          </span>
        </div>
        <div className="p-3">
          <div className="text-sm text-neutral-500">{TYPES[question.type]}</div>
          <div dangerouslySetInnerHTML={{ __html: question.question }} />
        </div>
      </div>
    );
  }

  const setChoice = (i: number, text: string) =>
    setDraft({
      ...draft,
      choices: draft.choices.map((c, j) => (j === i ? { ...c, text } : c)),
    });
  const setCorrectChoice = (i: number) =>
    setDraft({
      ...draft,
      choices: draft.choices.map((c, j) => ({ ...c, correct: j === i })),
    });
  const setAnswer = (i: number, text: string) =>
    setDraft({
      ...draft,
      answers: draft.answers.map((a, j) => (j === i ? text : a)),
    });

  return (
    <div className="wd-question-editor mb-4 rounded border border-neutral-300 bg-white p-3">
      <div className="mb-3 flex flex-wrap gap-2">
        <input
          className={`${input} flex-1`}
          value={draft.title}
          onChange={(e) => setDraft({ ...draft, title: e.target.value })}
        />
        <select
          className={input}
          value={draft.type}
          onChange={(e) => setDraft({ ...draft, type: e.target.value as Question["type"] })}
        >
          {Object.entries(TYPES).map(([value, label]) => (
            <option key={value} value={value}>
              {label}
            </option>
          ))}
        </select>
        <label className="flex items-center gap-2">
          pts:
          <input
            type="number"
            className={`${input} w-20`}
            value={draft.points}
            onChange={(e) => setDraft({ ...draft, points: parseInt(e.target.value) || 0 })}
          />
        </label>
      </div>
      <div className="mb-1">Question:</div>
      <ReactQuill
        theme="snow"
        value={draft.question}
        onChange={(value) => setDraft({ ...draft, question: value })}
        className="mb-4"
      />
      <div className="mb-2 font-semibold">Answers:</div>

      {draft.type === "MC" && (
        <div>
          {draft.choices.map((choice, i) => (
            <div key={i} className="mb-2 flex items-center gap-2">
              <input
                type="radio"
                name={`correct-${draft._id}`}
                checked={choice.correct}
                onChange={() => setCorrectChoice(i)}
                title="Correct answer"
              />
              <textarea
                rows={1}
                className={`${input} flex-1`}
                value={choice.text}
                onChange={(e) => setChoice(i, e.target.value)}
              />
              <FaTrash
                className="cursor-pointer text-red-600"
                onClick={() =>
                  setDraft({
                    ...draft,
                    choices: draft.choices.filter((_, j) => j !== i),
                  })
                }
              />
            </div>
          ))}
          <button
            type="button"
            className="text-red-600"
            onClick={() =>
              setDraft({
                ...draft,
                choices: [...draft.choices, { text: "", correct: false }],
              })
            }
          >
            + Add Another Answer
          </button>
        </div>
      )}

      {draft.type === "TF" && (
        <div className="flex gap-4">
          {[true, false].map((value) => (
            <label key={String(value)} className="flex items-center gap-2">
              <input
                type="radio"
                name={`tf-${draft._id}`}
                checked={draft.correctTF === value}
                onChange={() => setDraft({ ...draft, correctTF: value })}
              />
              {value ? "True" : "False"}
            </label>
          ))}
        </div>
      )}

      {draft.type === "FILL" && (
        <div>
          {draft.answers.map((answer, i) => (
            <div key={i} className="mb-2 flex items-center gap-2">
              <span className="text-sm">Possible Answer</span>
              <input
                className={`${input} flex-1`}
                value={answer}
                onChange={(e) => setAnswer(i, e.target.value)}
              />
              <FaTrash
                className="cursor-pointer text-red-600"
                onClick={() =>
                  setDraft({
                    ...draft,
                    answers: draft.answers.filter((_, j) => j !== i),
                  })
                }
              />
            </div>
          ))}
          <button
            type="button"
            className="text-red-600"
            onClick={() => setDraft({ ...draft, answers: [...draft.answers, ""] })}
          >
            + Add Another Answer
          </button>
        </div>
      )}

      <div className="mt-4 flex gap-2">
        <button
          type="button"
          className="rounded border border-neutral-300 bg-neutral-100 px-4 py-2"
          onClick={() => {
            setDraft(question);
            setEditing(false);
          }}
        >
          Cancel
        </button>
        <button
          type="button"
          className="rounded bg-red-600 px-4 py-2 text-white"
          onClick={() => {
            onSave(draft);
            setEditing(false);
          }}
        >
          Update Question
        </button>
      </div>
    </div>
  );
}
