const types = [
  "feat",
  "fix",
  "docs",
  "style",
  "refactor",
  "perf",
  "test",
  "build",
  "ci",
  "chore",
  "revert",
];
const header = new RegExp(`^(${types.join("|")})(\\([a-z0-9-]+(?:/[a-z0-9-]+)*\\))?!?: (\\S.*)$`);
const generated =
  /^(Merge (branch|pull request|remote-tracking branch) |Revert "|fixup! |squash! |amend! )/;
const maxHeader = 72;
const maxBody = 100;

const strip = (message: string) =>
  message
    .split("\n")
    .filter((line) => !line.startsWith("#"))
    .join("\n")
    .trim();

export const commitMessageProblems = (raw: string): string[] => {
  const message = strip(raw);
  const [first = "", second, ...rest] = message.split("\n");
  if (generated.test(first)) return [];
  const problems: string[] = [];
  const match = first.match(header);
  if (!match)
    problems.push(
      `1行目は Conventional Commits の「type(scope): subject」にする。type は ${types.join(", ")}`,
    );
  if (first.length > maxHeader) problems.push(`1行目は${maxHeader}文字以内にする`);
  const subject = match?.[3] ?? "";
  if (/^[A-Z]/.test(subject)) problems.push("subject は小文字で始める");
  if (subject.endsWith(".")) problems.push("subject の最後にピリオドを付けない");
  if (second !== undefined && second !== "") problems.push("1行目と本文のあいだに空行を入れる");
  if (rest.some((line) => line.length > maxBody))
    problems.push(`本文は1行${maxBody}文字以内で折り返す`);
  if (/[^\x20-\x7e\n\t]/.test(message)) problems.push("英語（ASCII）で書く");
  if (/(?<![.\w])claude\b|anthropic/i.test(message))
    problems.push("Claude や Anthropic の名前を入れない");
  return problems;
};
