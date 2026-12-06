"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { canEdit, useAccountContext } from "../../../../account/AccountContext";
import * as client from "../client";
import type { Attempt, Quiz } from "../client";

const yesNo = (value: boolean) => (value ? "Yes" : "No");

export default function QuizDetails() {
  const { cid, qid } = useParams<{ cid: string; qid: string }>();
  const { currentUser } = useAccountContext();
  const faculty = canEdit(currentUser);
  const [quiz, setQuiz] = useState<Quiz | null>(null);
  const [latest, setLatest] = useState<{
    attempt: Attempt | null;
    count: number;
  }>({
    attempt: null,
    count: 0,
  });

  useEffect(() => {
    const load = async () => {
      setQuiz(await client.findQuizById(qid));
      setLatest(await client.findLatestAttempt(qid));
    };
    load();
  }, [qid, currentUser]);

  if (!quiz) return null;
  const allowed = quiz.multipleAttempts ? quiz.howManyAttempts : 1;
  const button =
    "rounded border border-neutral-300 bg-neutral-100 px-4 py-2 text-neutral-900 no-underline";

  const rows: [string, string][] = [
    ["Quiz Type", quiz.quizType],
    ["Points", String(client.totalPoints(quiz))],
    ["Assignment Group", quiz.assignmentGroup],
    ["Shuffle Answers", yesNo(quiz.shuffleAnswers)],
    ["Time Limit", `${quiz.timeLimit} Minutes`],
    ["Multiple Attempts", yesNo(quiz.multipleAttempts)],
    ["How Many Attempts", String(allowed)],
    ["Show Correct Answers", quiz.showCorrectAnswers],
    ["Access Code", quiz.accessCode || "—"],
    ["One Question at a Time", yesNo(quiz.oneQuestionAtATime)],
    ["Webcam Required", yesNo(quiz.webcamRequired)],
    ["Lock Questions After Answering", yesNo(quiz.lockQuestionsAfterAnswering)],
    ["Due", quiz.dueDate || "—"],
    ["Available", quiz.availableDate || "—"],
    ["Until", quiz.untilDate || "—"],
  ];

  return (
    <div id="wd-quiz-details" className="max-w-3xl">
      <div className="mb-4 flex justify-center gap-2">
        {faculty ? (
          <>
            <Link
              href={`/courses/${cid}/quizzes/${qid}/take`}
              id="wd-quiz-preview"
              className={button}
            >
              Preview
            </Link>
            <Link href={`/courses/${cid}/quizzes/${qid}/edit`} id="wd-quiz-edit" className={button}>
              Edit
            </Link>
          </>
        ) : latest.count < allowed && client.availability(quiz) === "Available" ? (
          <Link
            href={`/courses/${cid}/quizzes/${qid}/take`}
            id="wd-quiz-start"
            className="rounded bg-red-600 px-4 py-2 text-white no-underline"
          >
            Start the Quiz
          </Link>
        ) : (
          <span className="text-neutral-600">
            {latest.count >= allowed ? "No attempts left." : client.availability(quiz)}
          </span>
        )}
        {!faculty && latest.attempt && (
          <Link
            href={`/courses/${cid}/quizzes/${qid}/results`}
            id="wd-quiz-last-attempt"
            className={button}
          >
            View Last Attempt (Score {latest.attempt.score})
          </Link>
        )}
      </div>
      <hr className="mb-4" />
      <h1 className="mb-4 text-2xl font-semibold">{quiz.title}</h1>
      {faculty && (
        <table className="mb-4">
          <tbody>
            {rows.map(([label, value]) => (
              <tr key={label}>
                <td className="py-1 pr-4 text-right font-semibold">{label}</td>
                <td className="py-1">{value}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
      {!faculty && (
        <p className="text-neutral-700">
          {client.availability(quiz)} | Due {quiz.dueDate || "—"} | {client.totalPoints(quiz)} pts |{" "}
          {quiz.questions.length} Questions | Attempts {latest.count}/{allowed}
        </p>
      )}
    </div>
  );
}
