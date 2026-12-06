"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import * as client from "../../../client";
import { canEdit, useAccountContext } from "../../../../account/AccountContext";

const input = "w-full rounded border border-neutral-300 px-3 py-2";
const label = "mb-1 block font-medium";

type Assignment = {
  _id: string;
  title?: string;
  description?: string;
  points?: number;
  available?: string;
  due?: string;
};

export default function AssignmentEditor() {
  const { cid, aid } = useParams<{ cid: string; aid: string }>();
  const router = useRouter();
  const [assignment, setAssignment] = useState<Assignment | null>(null);
  const faculty = canEdit(useAccountContext().currentUser);

  useEffect(() => {
    const load = async () => {
      const all: Assignment[] = await client.findAssignmentsForCourse(cid);
      setAssignment(all.find((a) => a._id === aid) ?? null);
    };
    load();
  }, [cid, aid]);

  const onSave = async () => {
    if (assignment) await client.updateAssignment(assignment);
    router.push(`/courses/${cid}/assignments`);
  };

  if (!assignment) return null;
  return (
    <div id="wd-assignments-editor" className="max-w-2xl">
      <label htmlFor="wd-name" className={label}>
        Assignment Name
      </label>
      <input
        id="wd-name"
        value={assignment.title ?? ""}
        onChange={(e) => setAssignment({ ...assignment, title: e.target.value })}
        className={`${input} mb-4`}
      />
      <textarea
        id="wd-description"
        rows={5}
        className={`${input} mb-4`}
        value={assignment.description ?? ""}
        onChange={(e) => setAssignment({ ...assignment, description: e.target.value })}
      />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-[180px_1fr] sm:items-start">
        <label htmlFor="wd-points" className="sm:pt-2 sm:text-right">
          Points
        </label>
        <input
          id="wd-points"
          type="number"
          value={assignment.points ?? 0}
          onChange={(e) =>
            setAssignment({
              ...assignment,
              points: parseInt(e.target.value) || 0,
            })
          }
          className={input}
        />

        <label htmlFor="wd-group" className="sm:pt-2 sm:text-right">
          Assignment Group
        </label>
        <select id="wd-group" defaultValue="ASSIGNMENTS" className={input}>
          <option value="ASSIGNMENTS">ASSIGNMENTS</option>
          <option value="QUIZZES">QUIZZES</option>
          <option value="EXAMS">EXAMS</option>
          <option value="PROJECT">PROJECT</option>
        </select>

        <label htmlFor="wd-display-grade-as" className="sm:pt-2 sm:text-right">
          Display Grade as
        </label>
        <select id="wd-display-grade-as" defaultValue="PERCENTAGE" className={input}>
          <option value="PERCENTAGE">Percentage</option>
          <option value="POINTS">Points</option>
        </select>

        <label htmlFor="wd-submission-type" className="sm:pt-2 sm:text-right">
          Submission Type
        </label>
        <div className="rounded border border-neutral-300 p-3">
          <select id="wd-submission-type" defaultValue="ONLINE" className={`${input} mb-3`}>
            <option value="ONLINE">Online</option>
            <option value="ON_PAPER">On Paper</option>
          </select>
          <div className="mb-2 font-medium">Online Entry Options</div>
          {[
            ["wd-text-entry", "Text Entry"],
            ["wd-website-url", "Website URL"],
            ["wd-media-recordings", "Media Recordings"],
            ["wd-student-annotation", "Student Annotation"],
            ["wd-file-upload", "File Uploads"],
          ].map(([id, text]) => (
            <div key={id} className="mb-1 flex items-center gap-2">
              <input type="checkbox" id={id} />
              <label htmlFor={id}>{text}</label>
            </div>
          ))}
        </div>

        <span className="sm:pt-2 sm:text-right">Assign</span>
        <div className="rounded border border-neutral-300 p-3">
          <label htmlFor="wd-assign-to" className={label}>
            Assign to
          </label>
          <input id="wd-assign-to" defaultValue="Everyone" className={`${input} mb-3`} />
          <label htmlFor="wd-due-date" className={label}>
            Due
          </label>
          <input
            type="date"
            id="wd-due-date"
            value={assignment.due ?? ""}
            onChange={(e) => setAssignment({ ...assignment, due: e.target.value })}
            className={`${input} mb-3`}
          />
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label htmlFor="wd-available-from" className={label}>
                Available from
              </label>
              <input
                type="date"
                id="wd-available-from"
                value={assignment.available ?? ""}
                onChange={(e) => setAssignment({ ...assignment, available: e.target.value })}
                className={input}
              />
            </div>
            <div>
              <label htmlFor="wd-available-until" className={label}>
                Until
              </label>
              <input
                type="date"
                id="wd-available-until"
                defaultValue="2026-05-20"
                className={input}
              />
            </div>
          </div>
        </div>
      </div>

      <hr className="my-4" />
      <div className="flex justify-end gap-2">
        <Link
          href={`/courses/${cid}/assignments`}
          id="wd-cancel"
          className="rounded border border-neutral-300 bg-neutral-100 px-4 py-2 text-neutral-900 no-underline"
        >
          Cancel
        </Link>
        {faculty && (
          <button
            type="button"
            id="wd-save"
            onClick={onSave}
            className="rounded bg-red-600 px-4 py-2 text-white"
          >
            Save
          </button>
        )}
      </div>
    </div>
  );
}
