"use client";

import { useState } from "react";
import { IoEllipsisVertical } from "react-icons/io5";

export default function QuizContextMenu({
  published,
  onEdit,
  onDelete,
  onTogglePublish,
  onSort,
}: {
  published: boolean;
  onEdit: () => void;
  onDelete: () => void;
  onTogglePublish: () => void;
  onSort: (sortBy: string) => void;
}) {
  const [open, setOpen] = useState(false);
  const item = "block w-full px-4 py-1.5 text-left text-sm hover:bg-neutral-100";
  const choose = (action: () => void) => () => {
    setOpen(false);
    action();
  };
  return (
    <div className="relative">
      <IoEllipsisVertical
        className="wd-quiz-context-menu cursor-pointer text-xl"
        onClick={() => setOpen(!open)}
      />
      {open && (
        <div className="absolute right-0 z-10 mt-1 w-48 rounded border bg-white shadow">
          <button type="button" className={item} onClick={choose(onEdit)}>
            Edit
          </button>
          <button type="button" className={item} onClick={choose(onDelete)}>
            Delete
          </button>
          <button type="button" className={item} onClick={choose(onTogglePublish)}>
            {published ? "Unpublish" : "Publish"}
          </button>
          <button type="button" className={item} onClick={choose(() => onSort("name"))}>
            Sort by name
          </button>
          <button type="button" className={item} onClick={choose(() => onSort("due"))}>
            Sort by due date
          </button>
          <button type="button" className={item} onClick={choose(() => onSort("available"))}>
            Sort by available date
          </button>
        </div>
      )}
    </div>
  );
}
