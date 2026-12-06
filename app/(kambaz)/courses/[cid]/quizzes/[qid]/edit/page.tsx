"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter, useSearchParams } from "next/navigation";
import DetailsEditor from "./DetailsEditor";
import QuestionsEditor from "./QuestionsEditor";
import * as client from "../../client";
import type { Quiz } from "../../client";

export default function QuizEditor() {
  const { cid, qid } = useParams<{ cid: string; qid: string }>();
  const router = useRouter();
  const searchParams = useSearchParams();
  const [tab, setTab] = useState(searchParams.get("tab") === "questions" ? "questions" : "details");
  const [quiz, setQuiz] = useState<Quiz | null>(null);

  useEffect(() => {
    const load = async () => setQuiz(await client.findQuizById(qid));
    load();
  }, [qid]);

  if (!quiz) return null;
  const listUrl = `/courses/${cid}/quizzes`;

  const onSave = async () => {
    await client.updateQuiz(quiz);
    router.push(`${listUrl}/${qid}`);
  };
  const onSaveAndPublish = async () => {
    await client.updateQuiz({ ...quiz, published: true });
    router.push(listUrl);
  };
  const onCancel = () => router.push(listUrl);

  const tabClass = (name: string) =>
    "cursor-pointer px-4 py-2 " +
    (tab === name
      ? "border border-b-0 border-neutral-300 bg-white text-neutral-900"
      : "text-red-600");

  return (
    <div id="wd-quiz-editor" className="max-w-3xl">
      <div className="mb-2 text-right text-sm">
        Points {client.totalPoints(quiz)} | {quiz.published ? "✅ Published" : "🚫 Not Published"}
      </div>
      <div className="mb-4 flex border-b border-neutral-300">
        <span
          id="wd-quiz-details-tab"
          className={tabClass("details")}
          onClick={() => setTab("details")}
        >
          Details
        </span>
        <span
          id="wd-quiz-questions-tab"
          className={tabClass("questions")}
          onClick={() => setTab("questions")}
        >
          Questions
        </span>
      </div>
      {tab === "details" ? (
        <DetailsEditor quiz={quiz} setQuiz={setQuiz} />
      ) : (
        <QuestionsEditor quiz={quiz} setQuiz={setQuiz} />
      )}
      <hr className="my-4" />
      <div className="flex justify-end gap-2">
        <button
          type="button"
          id="wd-quiz-cancel"
          onClick={onCancel}
          className="rounded border border-neutral-300 bg-neutral-100 px-4 py-2"
        >
          Cancel
        </button>
        {tab === "details" && (
          <button
            type="button"
            id="wd-quiz-save-publish"
            onClick={onSaveAndPublish}
            className="rounded border border-neutral-300 bg-neutral-100 px-4 py-2"
          >
            Save &amp; Publish
          </button>
        )}
        <button
          type="button"
          id="wd-quiz-save"
          onClick={onSave}
          className="rounded bg-red-600 px-4 py-2 text-white"
        >
          Save
        </button>
      </div>
    </div>
  );
}
