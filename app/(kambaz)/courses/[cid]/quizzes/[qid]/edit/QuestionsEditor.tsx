"use client";

import { useState } from "react";
import { FaPlus } from "react-icons/fa";
import QuestionEditor from "./QuestionEditor";
import { totalPoints, type Question, type Quiz } from "../../client";

export default function QuestionsEditor({
  quiz,
  setQuiz,
}: {
  quiz: Quiz;
  setQuiz: (quiz: Quiz) => void;
}) {
  const [newId, setNewId] = useState("");

  const onNewQuestion = () => {
    const question: Question = {
      _id: crypto.randomUUID(),
      type: "MC",
      title: "New Question",
      points: 1,
      question: "",
      choices: [
        { text: "", correct: true },
        { text: "", correct: false },
      ],
      correctTF: true,
      answers: [""],
    };
    setNewId(question._id);
    setQuiz({ ...quiz, questions: [...quiz.questions, question] });
  };
  const onSaveQuestion = (question: Question) =>
    setQuiz({
      ...quiz,
      questions: quiz.questions.map((q) => (q._id === question._id ? question : q)),
    });
  const onDeleteQuestion = (questionId: string) =>
    setQuiz({
      ...quiz,
      questions: quiz.questions.filter((q) => q._id !== questionId),
    });

  return (
    <div id="wd-quiz-questions-editor">
      <div className="mb-3 text-right">Points {totalPoints(quiz)}</div>
      {quiz.questions.length === 0 && <p className="text-neutral-600">No questions yet.</p>}
      {quiz.questions.map((question, index) => (
        <QuestionEditor
          key={question._id}
          index={index}
          question={question}
          startEditing={question._id === newId}
          onSave={onSaveQuestion}
          onDelete={() => onDeleteQuestion(question._id)}
        />
      ))}
      <div className="text-center">
        <button
          type="button"
          id="wd-new-question"
          onClick={onNewQuestion}
          className="inline-flex items-center gap-1 rounded border border-neutral-300 bg-neutral-100 px-4 py-2"
        >
          <FaPlus /> New Question
        </button>
      </div>
    </div>
  );
}
