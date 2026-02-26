export function calculateProgress(progress) {
  if (progress >= 100) return 100;
  return progress + 20;
}