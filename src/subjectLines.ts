import subjectLinesData from './subject-lines.json';

export interface Fields {
  topic: string;
  company: string;
}

const subjectLines: Record<string, string[]> = subjectLinesData;

export const styles = Object.keys(subjectLines);

const placeholder = /\{(topic|company)\}/g;

/**
 * Lines that can come up next for a style, with the fields filled in.
 *
 * Lines that need an empty field are left out. If any field is filled, only
 * lines that use one are returned, so what the user typed always shows up.
 */
export const getCandidates = (style: string, fields: Fields, currentLine: string) => {
  const plain: string[] = [];
  const personalized: string[] = [];

  for (const template of subjectLines[style]) {
    const used = [...template.matchAll(placeholder)].map((match) => match[1] as keyof Fields);
    if (used.some((field) => !fields[field].trim())) continue;

    const line = template.replace(placeholder, (_, field: keyof Fields) => fields[field].trim());
    // Leave out the current line so the same one never comes up twice in a row
    if (line === currentLine) continue;

    (used.length > 0 ? personalized : plain).push(line);
  }

  return personalized.length > 0 ? personalized : plain;
};
