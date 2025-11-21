// data/setsLesson.ts
export const setsLesson = [
  {
    step: 1,
    question: "Which of these is a set of fruits?",
    options: [
      { id: 1, text: "{apple, banana, orange}", correct: true },
      { id: 2, text: "{dog, cat, mouse}", correct: false },
      { id: 3, text: "{car, bike, train}", correct: false },
    ],
  },
  {
    step: 2,
    question: "Select all elements of the set S = {2, 4, 6}",
    options: [
      { id: 1, text: "2", correct: true },
      { id: 2, text: "3", correct: false },
      { id: 3, text: "6", correct: true },
      { id: 4, text: "5", correct: false },
    ],
    multi: true, // allow multiple selections
  },
  {
    step: 3,
    question: "Is 5 in the set S = {1, 2, 3, 4}?",
    options: [
      { id: 1, text: "Yes", correct: false },
      { id: 2, text: "No", correct: true },
    ],
  },
];
