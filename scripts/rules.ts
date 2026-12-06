import path from "node:path";

const codeFile = /\.[cm]?[jt]sx?$/;
const scriptFile = /\.[cm]?[jt]s$/;
const componentFile = /\.[jt]sx$/;
const cssFile = /\.css$/;

const lineComment = /(?:^|[^:\\/"'`\w$.])\/\/(?!\/)/m;
const blockComment = /(?:^|[\s;{}(),=])\/\*/m;
const cssComment = /\/\*/;

const styleProp = /\bstyle=\{/;
const styleTag = /<style[\s>]/;
const styleType = /\bCSSProp(?:erties)\b/;
const styleWrite = /\.style\.(?:setProperty|cssText|[a-zA-Z]+\s*=[^=])/;

const arbitraryValue = /(?:^|[\s"'`{])!?(?:[\w-]+:)*@?-?[a-z][\w-]*-\[[^\]\s]+\]/m;
const arbitraryProperty = /(?:^|[\s"'`{])!?(?:[\w-]+:)*\[(?:&|--|@|[a-z-]+:)[^\]\s]*\]/m;

const moduleSpecifier = /(?:\bfrom|\bimport)\s*\(?\s*["']([^"']+)["']/g;
const globSpecifier = /import\.meta\.glob(?:<[^>]*>)?\(\s*\[?\s*["']([^"']+)["']/g;
const cssSpecifier = /@(?:import|source|reference|plugin|config)\s+(?:not\s+)?["']([^"']+)["']/g;
const valueImport = /^import\s+(?!type\b)[^;]*?from\s*["']([^"']+)["']/gm;

const quoted = /"(?:\\.|[^"\\\n])*"|'(?:\\.|[^'\\\n])*'|`(?:\\.|[^`\\])*`/g;
const exportedString =
  /export\s+const\s+\w+\s*(?::[^=]+)?=\s*("(?:\\.|[^"\\\n])*"|'(?:\\.|[^'\\\n])*'|`(?:\\.|[^`\\])*`)/g;

const utility =
  /^(?:[a-z0-9@*-]+:)*!?-?(?:[a-z]+(?:-[a-z0-9./%]+)+|flex|grid|block|inline|hidden|contents|relative|absolute|fixed|sticky|static|truncate|underline|uppercase|lowercase|italic|border|rounded|shadow|grow|shrink|transition|antialiased|isolate|invisible|visible|container|outline|ring)$/;

const rawControl =
  /<(?:button|select|textarea|table|dialog)[\s>/]|<input(?![^>]*\btype=["']hidden["'])[\s>/]/;

const pageKeys =
  "page|p|id|no|c|cat|category|tag|mode|tab|step|sub|new|edit|slug|view|email|segment|section|item|post";
const searchParamUse = /\b(?:useSearchParams|URLSearchParams|searchParams)\b/;
const paramAccess = new RegExp(`\\.(?:get|set|has|append|delete)\\(\\s*["'](${pageKeys})["']`);
const paramObject = new RegExp(`set(?:Search)?Params\\(\\s*\\{[^}]*\\b(${pageKeys})\\s*:`);
const paramInUrl = new RegExp(`[?&](${pageKeys})=`);

const withoutStrings = (text: string) => text.replace(quoted, '""');

const looksLikeClasses = (literal: string) => {
  const tokens = literal
    .slice(1, -1)
    .replace(/\$\{[^}]*\}/g, " ")
    .split(/\s+/)
    .filter(Boolean);
  const hits = tokens.filter((token) => utility.test(token)).length;
  return hits >= 2 && hits * 2 >= tokens.length;
};

const toPosix = (value: string) => value.split(path.sep).join("/");

type Area = { label: string; allows: (target: string) => boolean; globs: boolean };

const areaOf = (rel: string): Area | null => {
  const sample = rel.match(/^app\/samples\/([^/]+)\//);
  if (sample) {
    const home = `app/samples/${sample[1]}`;
    return {
      label: `${home}/`,
      allows: (target) => target === home || target.startsWith(`${home}/`),
      globs: true,
    };
  }
  if (rel.startsWith("app/site/")) {
    return {
      label: "app/site/",
      allows: (target) => !target.startsWith("app/samples/"),
      globs: false,
    };
  }
  if (rel.startsWith("app/shared/")) {
    return {
      label: "app/shared/",
      allows: (target) => !target.startsWith("app/samples/") && !target.startsWith("app/site/"),
      globs: false,
    };
  }
  return null;
};

const targetOf = (root: string, file: string, specifier: string) => {
  if (specifier.startsWith("~/")) return toPosix(path.join("app", specifier.slice(2)));
  if (specifier.startsWith(".")) {
    return toPosix(path.relative(root, path.resolve(path.dirname(file), specifier)));
  }
  return null;
};

const specifiersOf = (text: string, globs: boolean) =>
  new Set(
    [
      ...text.matchAll(moduleSpecifier),
      ...text.matchAll(cssSpecifier),
      ...(globs ? text.matchAll(globSpecifier) : []),
    ].map((match) => match[1]),
  );

const shadcnPart = /^app\/(?:samples\/[^/]+|site)\/components\/ui\//;
const appCode = /^app\//;
const sampleRoot = /^(app\/samples\/[^/]+)\//;
const legacyRedirect = /^app\/samples\/[^/]+\/legacy\//;

const relOf = (root: string, file: string) => toPosix(path.relative(root, file));

const layerOf = (rel: string) => {
  const home = rel.match(sampleRoot)?.[1];
  if (!home) return null;
  const inner = rel.slice(home.length + 1);
  return { home, top: inner.split("/")[0] };
};

const architecture = (root: string, file: string, rel: string, text: string) => {
  const found: string[] = [];
  const layer = layerOf(rel);
  if (!layer) return found;

  if (layer.top === "content") {
    if (componentFile.test(rel)) found.push("content/ はデータだけ。.ts で書き、JSX を置かない");
    for (const [, specifier] of text.matchAll(valueImport)) {
      const target = targetOf(root, file, specifier);
      const local = target?.startsWith(`${layer.home}/content/`);
      const assets = target === `${layer.home}/assets`;
      if (!local && !assets) {
        found.push(
          `content/ は content/ と assets のほかを読まない（型は import type）: ${specifier}`,
        );
      }
    }
  }

  if (layer.top === "components") {
    for (const specifier of specifiersOf(text, false)) {
      const target = targetOf(root, file, specifier);
      if (target?.startsWith(`${layer.home}/pages/`)) {
        found.push(
          `components/ から pages/ を読まない（依存は pages → components の向きだけ）: ${specifier}`,
        );
      }
    }
  }

  return found;
};

export const editViolations = (root: string, file: string, text: string) =>
  shadcnPart.test(relOf(root, file))
    ? ["shadcn の部品（components/ui）は CLI で入れ、手で書き換えない"]
    : violations(root, file, text);

export const violations = (root: string, file: string, text: string) => {
  const rel = relOf(root, file);
  if (rel.startsWith("..") || /^(?:node_modules|build|\.react-router)\//.test(rel)) return [];
  if (shadcnPart.test(rel)) return [];
  const found: string[] = [];

  if (cssFile.test(rel)) {
    if (path.basename(rel) !== "app.css") {
      found.push("CSS は各 app.css のトークン・@utility だけに書き、ほかの CSS ファイルは作らない");
    }
    if (cssComment.test(text)) found.push("コメントを書かない");
  }

  if (codeFile.test(rel)) {
    const code = withoutStrings(text);
    if (lineComment.test(code) || blockComment.test(code)) found.push("コメントを書かない");
    if (styleProp.test(text) || styleTag.test(text) || styleType.test(text)) {
      found.push("style 属性・style 要素を使わず Tailwind のクラスで書く");
    }
    if (styleWrite.test(text)) found.push("要素の style を JavaScript から書き換えない");
    if (arbitraryValue.test(text) || arbitraryProperty.test(text)) {
      found.push("Tailwind の任意値（[...]）を使わず、app.css のトークンか @utility を使う");
    }
  }

  if (appCode.test(rel) && scriptFile.test(rel)) {
    if ((text.match(quoted) ?? []).some(looksLikeClasses)) {
      found.push(
        "クラスの文字列を .ts に置いて配らない。見た目は .tsx の部品にまとめ、種類は props（cva）で切り替える",
      );
    }
  }

  if (appCode.test(rel) && componentFile.test(rel)) {
    if ([...text.matchAll(exportedString)].some((match) => looksLikeClasses(match[1]))) {
      found.push("クラスの文字列を export しない。部品にして props で種類を切り替える");
    }
    if (rawControl.test(text)) {
      found.push(
        "button・input・select・textarea・table・dialog を直接書かない。shadcn の部品（components/ui）を使う",
      );
    }
  }

  if (appCode.test(rel) && codeFile.test(rel) && !legacyRedirect.test(rel)) {
    const key =
      (searchParamUse.test(text) &&
        (text.match(paramAccess)?.[1] ?? text.match(paramObject)?.[1])) ||
      (text.match(quoted) ?? []).map((literal) => literal.match(paramInUrl)?.[1]).find(Boolean);
    if (key) {
      found.push(
        `ページの切り替え（${key}）をクエリで持たない。ページ送り・カテゴリ・タブ・モード・詳細は routes.ts のパスにする（クエリは検索語・並び順・絞り込みだけ）`,
      );
    }
  }

  found.push(...architecture(root, file, rel, text));

  const area = areaOf(rel);
  if (area && (codeFile.test(rel) || cssFile.test(rel))) {
    const outside = [...specifiersOf(text, area.globs)]
      .map((specifier) => ({ specifier, target: targetOf(root, file, specifier) }))
      .filter(({ target }) => target !== null && !area.allows(target));
    for (const { specifier } of outside) {
      found.push(`${area.label} の外を参照しない: ${specifier}`);
    }
  }

  return found;
};
