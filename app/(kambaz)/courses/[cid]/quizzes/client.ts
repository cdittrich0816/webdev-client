import axios from "axios";
const axiosWithCredentials = axios.create({ withCredentials: true });
const HTTP_SERVER = process.env.NEXT_PUBLIC_HTTP_SERVER;
const COURSES_API = `${HTTP_SERVER}/api/courses`;
const QUIZZES_API = `${HTTP_SERVER}/api/quizzes`;

export type Choice = { text: string; correct: boolean };
export type Question = {
  _id: string;
  type: "MC" | "TF" | "FILL";
  title: string;
  points: number;
  question: string;
  choices: Choice[];
  correctTF: boolean;
  answers: string[];
};
export type Quiz = {
  _id: string;
  title: string;
  description?: string;
  course: string;
  published: boolean;
  quizType: string;
  assignmentGroup: string;
  shuffleAnswers: boolean;
  timeLimit: number;
  multipleAttempts: boolean;
  howManyAttempts: number;
  showCorrectAnswers: string;
  accessCode: string;
  oneQuestionAtATime: boolean;
  webcamRequired: boolean;
  lockQuestionsAfterAnswering: boolean;
  dueDate?: string;
  availableDate?: string;
  untilDate?: string;
  questions: Question[];
};
export type Answer = { question: string; answer: string; correct: boolean };
export type Attempt = {
  _id?: string;
  answers: Answer[];
  score: number;
  attempt?: number;
  date?: string;
};

export const availability = (quiz: Quiz) => {
  const now = new Date();
  if (quiz.untilDate && now > new Date(`${quiz.untilDate}T23:59:59`)) return "Closed";
  if (quiz.availableDate && now < new Date(`${quiz.availableDate}T00:00:00`))
    return `Not available until ${quiz.availableDate}`;
  return "Available";
};

export const totalPoints = (quiz: Quiz) =>
  quiz.questions.reduce((sum, q) => sum + (q.points || 0), 0);

export const findQuizzesForCourse = async (courseId: string) => {
  const { data } = await axios.get(`${COURSES_API}/${courseId}/quizzes`);
  return data;
};
export const createQuizForCourse = async (courseId: string, quiz: Partial<Quiz>) => {
  const { data } = await axios.post(`${COURSES_API}/${courseId}/quizzes`, quiz);
  return data;
};
export const findQuizById = async (quizId: string) => {
  const { data } = await axios.get(`${QUIZZES_API}/${quizId}`);
  return data;
};
export const updateQuiz = async (quiz: Quiz) => {
  const { data } = await axios.put(`${QUIZZES_API}/${quiz._id}`, quiz);
  return data;
};
export const deleteQuiz = async (quizId: string) => {
  const { data } = await axios.delete(`${QUIZZES_API}/${quizId}`);
  return data;
};
export const submitAttempt = async (quizId: string, answers: Record<string, string>) => {
  const { data } = await axiosWithCredentials.post(`${QUIZZES_API}/${quizId}/attempts`, answers);
  return data;
};
export const findLatestAttempt = async (quizId: string) => {
  const { data } = await axiosWithCredentials.get(`${QUIZZES_API}/${quizId}/attempts/latest`);
  return data;
};
