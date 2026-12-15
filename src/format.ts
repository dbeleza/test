// A pipe would start a new cell when the changelog is shown as a table.
export function row(subject: string): string {
  return `- ${subject.replace(/\|/g, "\\|")}`;
}
