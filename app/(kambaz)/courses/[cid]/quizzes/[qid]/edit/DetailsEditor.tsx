"use client";

import dynamic from "next/dynamic";
import "react-quill-new/dist/quill.snow.css";
import { totalPoints, type Quiz } from "../../client";

const ReactQuill = dynamic(() => import("react-quill-new"), { ssr: false });
const input = "w-full rounded border border-neutral-300 px-3 py-2";

export default function DetailsEditor({
  quiz,
  setQuiz,
}: {
  quiz: Quiz;
  setQuiz: (quiz: Quiz) => void;
}) {
  const set = (field: keyof Quiz, value: string | number | boolean) =>
    setQuiz({ ...quiz, [field]: value });
  const select = (field: keyof Quiz, options: string[]) => (
    <select
      value={String(quiz[field])}
      onChange={(e) => set(field, e.target.value)}
      className={input}
    >
      {options.map((option) => (
        <option key={option}>{option}</option>
      ))}
    </select>
  );
  const checkbox = (field: keyof Quiz, text: string) => (
    <label className="flex items-center gap-2">
      <input
        type="checkbox"
        checked={Boolean(quiz[field])}
        onChange={(e) => set(field, e.target.checked)}
      />
      {text}
    </label>
  );
  const date = (field: keyof Quiz) => (
    <input
      type="date"
      value={String(quiz[field] ?? "")}
      onChange={(e) => set(field, e.target.value)}
      className={input}
    />
  );

  return (
    <div id="wd-quiz-details-editor">
      <input
        id="wd-quiz-title"
        value={quiz.title}
        onChange={(e) => set("title", e.target.value)}
        className={`${input} mb-4`}
      />
      <div className="mb-1">Quiz Instructions:</div>
      <ReactQuill
        theme="snow"
        value={quiz.description ?? ""}
        onChange={(value) => set("description", value)}
        className="mb-4 bg-white"
      />
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-[180px_1fr] sm:items-center">
        <span className="sm:text-right">Quiz Type</span>
        {select("quizType", ["Graded Quiz", "Practice Quiz", "Graded Survey", "Ungraded Survey"])}

        <span className="sm:text-right">Points</span>
        <span>{totalPoints(quiz)}</span>

        <span className="sm:text-right">Assignment Group</span>
        {select("assignmentGroup", ["Quizzes", "Exams", "Assignments", "Project"])}

        <span className="sm:text-right sm:self-start">Options</span>
        <div className="flex flex-col gap-2 rounded border border-neutral-300 p-3">
          {checkbox("shuffleAnswers", "Shuffle Answers")}
          <label className="flex items-center gap-2">
            Time Limit
            <input
              type="number"
              value={quiz.timeLimit}
              onChange={(e) => set("timeLimit", parseInt(e.target.value) || 0)}
              className="w-20 rounded border border-neutral-300 px-2 py-1"
            />
            Minutes
          </label>
          {checkbox("multipleAttempts", "Allow Multiple Attempts")}
          {quiz.multipleAttempts && (
            <label className="flex items-center gap-2">
              How Many Attempts
              <input
                type="number"
                min={1}
                value={quiz.howManyAttempts}
                onChange={(e) => set("howManyAttempts", parseInt(e.target.value) || 1)}
                className="w-20 rounded border border-neutral-300 px-2 py-1"
              />
            </label>
          )}
          {checkbox("oneQuestionAtATime", "One Question at a Time")}
          {checkbox("webcamRequired", "Webcam Required")}
          {checkbox("lockQuestionsAfterAnswering", "Lock Questions After Answering")}
        </div>

        <span className="sm:text-right">Show Correct Answers</span>
        {select("showCorrectAnswers", ["After submission", "After due date", "Never"])}

        <span className="sm:text-right">Access Code</span>
        <input
          value={quiz.accessCode}
          onChange={(e) => set("accessCode", e.target.value)}
          className={input}
        />

        <span className="sm:text-right">Due</span>
        {date("dueDate")}
        <span className="sm:text-right">Available from</span>
        {date("availableDate")}
        <span className="sm:text-right">Until</span>
        {date("untilDate")}
      </div>
    </div>
  );
}
