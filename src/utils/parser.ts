export function parseResume(file: File): Promise<{ skills: string[] }> {
  return new Promise((resolve) => {
    // Simulate resume parsing
    setTimeout(() => {
      resolve({
        skills: ["JavaScript", "React", "TypeScript", "Node.js"],
      });
    }, 1500);
  });
}
