import { Task } from '../types';

export const MIN_SCORE = 1;
export const MAX_SCORE = 10;

export function calcularScore(task: Pick<Task, 'status'>): number {
  // Placeholder: implement the scoring rules based on ICE or similar.
  // Por ahora devolvemos un valor por defecto.
  return (MAX_SCORE + MIN_SCORE) / 2;
}

export function validarTarea(task: Partial<Task>): boolean {
  return Boolean(task.title && task.description);
}
