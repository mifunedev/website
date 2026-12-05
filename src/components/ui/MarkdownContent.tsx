"use client";

import ReactMarkdown from "react-markdown";
import rehypeRaw from "rehype-raw";
import rehypeHighlight from "rehype-highlight";
import remarkGfm from "remark-gfm";
import { MermaidDiagram } from "./MermaidDiagram";
import type { Components } from "react-markdown";

interface MarkdownContentProps {
  content: string;
}

export function MarkdownContent({ content }: MarkdownContentProps) {
  const components: Partial<Components> = {
    pre({ node, children, ...props }) {
      const child = node?.children[0];
      const isMermaid =
        child?.type === "element" &&
        child.tagName === "code" &&
        String(child.properties?.className ?? "").includes("language-mermaid");

      if (isMermaid) {
        return <>{children}</>;
      }

      return <pre {...props}>{children}</pre>;
    },
    code({ className, children, ...props }) {
      const match = /language-(\w+)/.exec(className || "");
      const language = match ? match[1] : "";
      const codeString = String(children).replace(/\n$/, "");

      if (language === "mermaid") {
        return <MermaidDiagram chart={codeString} />;
      }

      if (!match && !codeString.includes("\n")) {
        return (
          <code className={className} {...props}>
            {children}
          </code>
        );
      }

      return (
        <code className={className} {...props}>
          {children}
        </code>
      );
    },
  };

  return (
    <ReactMarkdown
      remarkPlugins={[remarkGfm]}
      rehypePlugins={[rehypeRaw, rehypeHighlight]}
      components={components}
    >
      {content}
    </ReactMarkdown>
  );
}
