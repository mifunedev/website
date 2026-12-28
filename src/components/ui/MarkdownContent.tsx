"use client";

import {
  isValidElement,
  useEffect,
  useRef,
  useState,
  type ComponentPropsWithoutRef,
  type ReactNode,
} from "react";
import { Check, Copy } from "lucide-react";
import ReactMarkdown from "react-markdown";
import rehypeRaw from "rehype-raw";
import rehypeHighlight from "rehype-highlight";
import remarkGfm from "remark-gfm";
import { ConsoleLink } from "@/components/ConsoleLink";
import { MermaidDiagram } from "./MermaidDiagram";
import type { Components } from "react-markdown";

interface MarkdownContentProps {
  content: string;
}

function slugifyHeading(text: string): string {
  return text
    .replace(/!\[([^\]]*)\]\([^)]*\)/g, "$1")
    .replace(/\[([^\]]+)\]\([^)]*\)/g, "$1")
    .replace(/[`*_~]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "");
}

function extractText(node: ReactNode): string {
  if (typeof node === "string" || typeof node === "number") {
    return String(node);
  }
  if (Array.isArray(node)) {
    return node.map(extractText).join("");
  }
  if (isValidElement<{ children?: ReactNode }>(node)) {
    return extractText(node.props.children);
  }
  return "";
}

function CodeBlockWithCopy({
  className,
  children,
  ...props
}: ComponentPropsWithoutRef<"pre">) {
  const [copied, setCopied] = useState(false);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  async function handleCopy() {
    const codeText = extractText(children).replace(/\n$/, "");
    try {
      await navigator.clipboard.writeText(codeText);
      setCopied(true);
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
      timeoutRef.current = setTimeout(() => {
        setCopied(false);
      }, 2000);
    } catch {
      setCopied(false);
    }
  }

  return (
    <div className="group relative my-6 overflow-hidden rounded-lg">
      <button
        type="button"
        onClick={handleCopy}
        aria-label={copied ? "Copied" : "Copy code"}
        className="absolute right-2 top-2 z-10 inline-flex min-h-11 min-w-11 items-center justify-center rounded-md border border-border/80 bg-background/90 text-foreground/80 backdrop-blur-xs transition-colors hover:border-oh-accent/60 hover:text-oh-accent focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-oh-focus motion-reduce:transition-none"
      >
        {copied ? (
          <Check className="h-4 w-4 text-oh-accent" aria-hidden="true" />
        ) : (
          <Copy className="h-4 w-4" aria-hidden="true" />
        )}
      </button>
      <pre
        {...props}
        className={["max-w-full overflow-x-auto pr-14", className]
          .filter(Boolean)
          .join(" ")}
      >
        {children}
      </pre>
    </div>
  );
}

export function MarkdownContent({ content }: MarkdownContentProps) {
  const h2Counts = new Map<string, number>();
  const h3Counts = new Map<string, number>();

  const nextHeadingId = (counts: Map<string, number>, children: ReactNode) => {
    const baseId = slugifyHeading(extractText(children));
    if (!baseId) {
      return undefined;
    }
    const count = (counts.get(baseId) ?? 0) + 1;
    counts.set(baseId, count);
    return count === 1 ? baseId : `${baseId}-${count}`;
  };

  const components: Partial<Components> = {
    h2({ className, children, id, ...props }) {
      const headingId = id ?? nextHeadingId(h2Counts, children);
      return (
        <h2
          {...props}
          id={headingId}
          className={["scroll-mt-24", className].filter(Boolean).join(" ")}
        >
          {children}
        </h2>
      );
    },
    h3({ className, children, id, ...props }) {
      const headingId = id ?? nextHeadingId(h3Counts, children);
      return (
        <h3
          {...props}
          id={headingId}
          className={["scroll-mt-24", className].filter(Boolean).join(" ")}
        >
          {children}
        </h3>
      );
    },
    pre({ node, children, ...props }) {
      const child = node?.children[0];
      const cls =
        child?.type === "element" && child.tagName === "code"
          ? child.properties?.className
          : undefined;
      const classText = Array.isArray(cls) ? cls.join(" ") : String(cls ?? "");
      const isMermaid = classText.includes("language-mermaid");

      if (isMermaid) {
        return <>{children}</>;
      }

      return <CodeBlockWithCopy {...props}>{children}</CodeBlockWithCopy>;
    },
    code({ className, children, ...props }) {
      const match = /language-(\w+)/.exec(className || "");
      const language = match ? match[1] : "";
      const codeString = extractText(children).replace(/\n$/, "");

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
    table({ className, children, ...props }) {
      return (
        <div className="my-6 w-full overflow-x-auto rounded-lg border border-border">
          <table
            {...props}
            className={["m-0 w-full", className].filter(Boolean).join(" ")}
          >
            {children}
          </table>
        </div>
      );
    },
    img({ className, alt, ...props }) {
      return (
        <img
          {...props}
          alt={alt ?? ""}
          className={["h-auto max-w-full rounded-lg", className]
            .filter(Boolean)
            .join(" ")}
        />
      );
    },
    video({ className, controls, children, ...props }) {
      return (
        <video
          {...props}
          controls={controls ?? true}
          className={[
            "my-6 h-auto w-full max-w-full rounded-lg border border-border",
            className,
          ]
            .filter(Boolean)
            .join(" ")}
        >
          {children}
        </video>
      );
    },
    a({ className, children, ...props }) {
      return (
        <ConsoleLink
          {...props}
          className={[
            "rounded-xs text-oh-accent underline-offset-4 transition-colors hover:text-oh-accent/80 focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-oh-focus motion-reduce:transition-none",
            className,
          ]
            .filter(Boolean)
            .join(" ")}
        >
          {children}
        </ConsoleLink>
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
