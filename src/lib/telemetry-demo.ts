export const questions = [
  "Analyze our user telemetry data for anomalies and generate a summary report.",
  "Chart the booking error rate by hour.",
  "Which hour needs investigation?",
] as const;

export type Sample = { hour: string; rate: number };
export type Step = { worker: string; message: string; samples?: Sample[] };
