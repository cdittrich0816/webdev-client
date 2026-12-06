"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import QuestionView from "../QuestionView";
import { canEdit, useAccountContext } from "../../../../../account/AccountContext";
import * as client from "../../client";
import type { Attempt, Quiz } from "../../client";

export default function TakeQuiz() {
  const { cid, qid } = useParams<{ cid: string; qid: string }>();
  const router = useRouter();
  const { currentUser } = useAccountContext();
  const faculty = canEdit(currentUser);
  const [quiz, setQuiz] = useState<Quiz | null>(null);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [result, setResult] = useState<Attempt | null>(null);
  const [code, setCode] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    const load = async () => setQuiz(await client.findQuizById(qid));
    load();
  }, [qid]);

  if (!quiz) return null;

  if (!faculty && quiz.accessCode && code !== quiz.accessCode) {
    return (
      <div id="wd-quiz-access-code" className="max-w-sm">
        <h1 className="mb-3 text-2xl font-semibold">{quiz.title}</h1>
        <label className="mb-1 block">Access Code</label>
        <input
          className="w-full rounded border border-neutral-300 px-3 py-2"
          value={code}
          onChange={(e) => setCode(e.target.value)}
        />
      </div>
    );
  }

  const onSubmit = async () => {
    try {
      const attempt = await client.submitAttempt(qid, answers);
      if (faculty) setResult(attempt);
      else router.push(`/courses/${cid}/quizzes/${qid}/results`);
    } catch {
      setError("You have no attempts left for this quiz.");
    }
  };
  const correctFor = (questionId: string) =>
    result?.answers.find((a) => a.question === questionId)?.correct;

  return (
    <div id="wd-take-quiz" className="max-w-3xl">
      {faculty && (
        <div className="mb-3 rounded bg-red-100 px-3 py-2 text-red-800">
          This is a preview of the published version of the quiz
        </div>
      )}
      <h1 className="mb-3 text-2xl font-semibold">{quiz.title}</h1>
      <div className="mb-4" dangerouslySetInnerHTML={{ __html: quiz.description ?? "" }} />
      {error && <div className="mb-3 rounded bg-red-100 px-3 py-2 text-red-800">{error}</div>}
      {result && (
        <div id="wd-quiz-score" className="mb-4 text-xl font-semibold">
          Score: {result.score} / {client.totalPoints(quiz)}
        </div>
      )}
      {quiz.questions.map((question, index) => (
        <QuestionView
          key={question._id}
          index={index}
          question={question}
          answer={answers[question._id] ?? ""}
          onAnswer={
            result ? undefined : (answer) => setAnswers({ ...answers, [question._id]: answer })
          }
          correct={result ? correctFor(question._id) : undefined}
        />
      ))}
      <div className="flex justify-end gap-2">
        {faculty && (
          <Link
            href={`/courses/${cid}/quizzes/${qid}/edit?tab=questions`}
            id="wd-quiz-edit-questions"
            className="rounded border border-neutral-300 bg-neutral-100 px-4 py-2 text-neutral-900 no-underline"
          >
            Edit Quiz
          </Link>
        )}
        {!result && (
          <button
            type="button"
            id="wd-quiz-submit"
            onClick={onSubmit}
            className="rounded bg-red-600 px-4 py-2 text-white"
          >
            Submit Quiz
          </button>
        )}
        {result && (
          <button
            type="button"
            onClick={() => {
              setResult(null);
              setAnswers({});
            }}
            className="rounded bg-red-600 px-4 py-2 text-white"
          >
            Preview Again
          </button>
        )}
      </div>
    </div>
  );
}
