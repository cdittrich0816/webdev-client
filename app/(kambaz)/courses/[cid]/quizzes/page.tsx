"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { FaPlus, FaRocket } from "react-icons/fa";
import QuizContextMenu from "./QuizContextMenu";
import { canEdit, useAccountContext } from "../../../account/AccountContext";
import * as client from "./client";
import type { Quiz } from "./client";

export default function Quizzes() {
  const { cid } = useParams<{ cid: string }>();
  const router = useRouter();
  const { currentUser } = useAccountContext();
  const faculty = canEdit(currentUser);
  const [quizzes, setQuizzes] = useState<Quiz[]>([]);
  const [scores, setScores] = useState<Record<string, number>>({});
  const [sortBy, setSortBy] = useState("name");

  useEffect(() => {
    const load = async () => {
      const all: Quiz[] = await client.findQuizzesForCourse(cid);
      setQuizzes(all);
      if (currentUser?.role === "STUDENT") {
        const latest: Record<string, number> = {};
        for (const quiz of all) {
          const { attempt } = await client.findLatestAttempt(quiz._id);
          if (attempt) latest[quiz._id] = attempt.score;
        }
        setScores(latest);
      }
    };
    load();
  }, [cid, currentUser]);

  const onAddQuiz = async () => {
    const quiz = await client.createQuizForCourse(cid, {
      title: "New Quiz",
      description: "",
      questions: [],
    });
    router.push(`/courses/${cid}/quizzes/${quiz._id}`);
  };
  const onDeleteQuiz = async (quizId: string) => {
    await client.deleteQuiz(quizId);
    setQuizzes(quizzes.filter((q) => q._id !== quizId));
  };
  const onTogglePublish = async (quiz: Quiz) => {
    const updated = { ...quiz, published: !quiz.published };
    await client.updateQuiz(updated);
    setQuizzes(quizzes.map((q) => (q._id === quiz._id ? updated : q)));
  };

  const sortKey = (quiz: Quiz) =>
    sortBy === "due"
      ? (quiz.dueDate ?? "")
      : sortBy === "available"
        ? (quiz.availableDate ?? "")
        : quiz.title;
  const visible = quizzes
    .filter((q) => faculty || q.published)
    .sort((a, b) => sortKey(a).localeCompare(sortKey(b)));

  return (
    <div id="wd-quizzes">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <select
          id="wd-quizzes-sort"
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
          className="rounded border px-3 py-1.5 text-sm"
        >
          <option value="name">Sort by name</option>
          <option value="due">Sort by due date</option>
          <option value="available">Sort by available date</option>
        </select>
        {faculty && (
          <button
            id="wd-add-quiz"
            type="button"
            onClick={onAddQuiz}
            className="inline-flex items-center gap-1 rounded bg-red-600 px-3 py-1.5 text-sm font-medium text-white"
          >
            <FaPlus /> Quiz
          </button>
        )}
      </div>
      <h3 className="mb-3 rounded bg-neutral-200 p-3 text-lg">Assignment Quizzes</h3>
      {visible.length === 0 && (
        <p id="wd-quizzes-empty" className="text-neutral-600">
          {faculty
            ? "No quizzes yet. Click the + Quiz button to add one."
            : "No quizzes available."}
        </p>
      )}
      <ul id="wd-quiz-list" className="m-0 list-none p-0">
        {visible.map((quiz) => (
          <li
            key={quiz._id}
            className="wd-quiz mb-3 flex items-center gap-3 border border-neutral-300 border-l-[3px] border-l-green-600 bg-white p-3"
          >
            <FaRocket className="shrink-0 text-xl text-green-700" />
            <div className="flex-1">
              <Link
                href={`/courses/${cid}/quizzes/${quiz._id}`}
                className="font-semibold text-neutral-900 no-underline"
              >
                {quiz.title}
              </Link>
              <div className="mt-1 text-sm text-neutral-600">
                <b>{client.availability(quiz)}</b> | Due {quiz.dueDate || "—"} |{" "}
                {client.totalPoints(quiz)} pts | {quiz.questions.length} Questions
                {scores[quiz._id] !== undefined && ` | Score ${scores[quiz._id]}`}
              </div>
            </div>
            {faculty && (
              <>
                <span
                  className="wd-quiz-publish cursor-pointer text-lg"
                  title={quiz.published ? "Published" : "Unpublished"}
                  onClick={() => onTogglePublish(quiz)}
                >
                  {quiz.published ? "✅" : "🚫"}
                </span>
                <QuizContextMenu
                  published={quiz.published}
                  onEdit={() => router.push(`/courses/${cid}/quizzes/${quiz._id}`)}
                  onDelete={() => onDeleteQuiz(quiz._id)}
                  onTogglePublish={() => onTogglePublish(quiz)}
                  onSort={setSortBy}
                />
              </>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}
