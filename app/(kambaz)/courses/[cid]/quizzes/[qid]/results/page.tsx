"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import QuestionView from "../QuestionView";
import { useAccountContext } from "../../../../../account/AccountContext";
import * as client from "../../client";
import type { Attempt, Quiz } from "../../client";

export default function QuizResults() {
  const { cid, qid } = useParams<{ cid: string; qid: string }>();
  const { currentUser } = useAccountContext();
  const [quiz, setQuiz] = useState<Quiz | null>(null);
  const [latest, setLatest] = useState<{
    attempt: Attempt | null;
    count: number;
  } | null>(null);

  useEffect(() => {
    const load = async () => {
      setQuiz(await client.findQuizById(qid));
      setLatest(await client.findLatestAttempt(qid));
    };
    load();
  }, [qid, currentUser]);

  if (!quiz || !latest) return null;
  const attempt = latest.attempt;
  const allowed = quiz.multipleAttempts ? quiz.howManyAttempts : 1;
  const answerFor = (questionId: string) => attempt?.answers.find((a) => a.question === questionId);

  return (
    <div id="wd-quiz-results" className="max-w-3xl">
      <h1 className="mb-3 text-2xl font-semibold">{quiz.title}</h1>
      {!attempt ? (
        <p>You have not taken this quiz yet.</p>
      ) : (
        <>
          <div className="mb-4 text-neutral-700">
            <div id="wd-quiz-score" className="text-xl font-semibold text-neutral-900">
              Score: {attempt.score} / {client.totalPoints(quiz)}
            </div>
            Attempt {attempt.attempt} of {allowed} | Submitted{" "}
            {attempt.date ? new Date(attempt.date).toLocaleString() : ""}
          </div>
          {quiz.questions.map((question, index) => (
            <QuestionView
              key={question._id}
              index={index}
              question={question}
              answer={answerFor(question._id)?.answer ?? ""}
              correct={answerFor(question._id)?.correct ?? false}
            />
          ))}
        </>
      )}
      <div className="flex justify-end gap-2">
        {latest.count < allowed && (
          <Link
            href={`/courses/${cid}/quizzes/${qid}/take`}
            className="rounded bg-red-600 px-4 py-2 text-white no-underline"
          >
            Take Again
          </Link>
        )}
        <Link
          href={`/courses/${cid}/quizzes`}
          className="rounded border border-neutral-300 bg-neutral-100 px-4 py-2 text-neutral-900 no-underline"
        >
          Back to Quizzes
        </Link>
      </div>
    </div>
  );
}
