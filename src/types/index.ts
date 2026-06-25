export interface User {
  name: string;
  email: string;
}

export interface Question {
  id: number;
  question: string;
  answer: string;
}

export interface Topic {
  id: string;
  title: string;
  description: string;
  icon: string;
  questionCount: number;
  questions: Question[];
}
