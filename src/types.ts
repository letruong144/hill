export interface Question {
  id: number;
  text: string;
  options: string[];
  correctAnswer: string;
}

export interface QuizState {
  answers: Record<number, string>;
  submitted: boolean;
}
