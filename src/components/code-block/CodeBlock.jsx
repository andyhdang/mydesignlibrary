import { useState } from "react";
import "./CodeBlock.css";

const grammars = {
  jsx: {
    pattern: /(<\/?)([A-Za-z][\w.]*)|(\{[^{}]*\})|("[^"]*")|([\w-]+)(?==)|(\/?>|=)/g,
    types: [null, "punctuation", "tag", "expression", "string", "attribute", "punctuation"],
  },
  css: {
    pattern: /(\/\*[\s\S]*?\*\/)|("[^"]*")|([.@][\w-]+)|([\w-]+)(?=\s*:)|((?<![\w-])-?\d*\.?\d+(?:ms|s|rem|px|%)?)|([{}:;()])/g,
    types: [null, "comment", "string", "tag", "attribute", "expression", "punctuation"],
  },
  js: {
    pattern: /(\/\/.*)|("[^"]*"|'[^']*'|`[^`]*`)|(\b(?:const|let|if|return|function|true|false|null)\b)|([A-Za-z_$][\w$]*)(?=\()|((?<![\w$])\d+)|([{}()[\].,;:=<>!?&|]+)/g,
    types: [null, "comment", "string", "tag", "attribute", "expression", "punctuation"],
  },
};

function highlight(code, language) {
  const { pattern, types } = grammars[language] ?? grammars.jsx;
  const nodes = [];
  let lastIndex = 0;

  for (const match of code.matchAll(pattern)) {
    if (match.index > lastIndex) {
      nodes.push(code.slice(lastIndex, match.index));
    }

    if (language === "jsx" && match[2]) {
      nodes.push(<span key={match.index} className="code-block__punctuation">{match[1]}</span>);
      nodes.push(<span key={`${match.index}-tag`} className="code-block__tag">{match[2]}</span>);
    } else {
      const type = types[match.findIndex((group, index) => index > 0 && group !== undefined)];
      nodes.push(<span key={match.index} className={`code-block__${type}`}>{match[0]}</span>);
    }
    lastIndex = match.index + match[0].length;
  }

  nodes.push(code.slice(lastIndex));
  return nodes;
}

export default function CodeBlock({ code, label = "Code example", language = "jsx" }) {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <figure className="code-block">
      <figcaption className="code-block__header">
        <span className="code-block__label">{label}</span>
        <span className="code-block__language">{language.toUpperCase()}</span>
        <button type="button" className="code-block__copy" onClick={copy}>
          {copied ? "Copied" : "Copy"}
        </button>
        <span className="code-block__status" role="status" aria-live="polite">{copied ? "Copied to clipboard" : ""}</span>
      </figcaption>
      <pre className="code-block__pre" tabIndex="0" aria-label={label}>
        <code className={`language-${language}`}>{highlight(code, language)}</code>
      </pre>
    </figure>
  );
}
