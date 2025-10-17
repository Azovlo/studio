'use client';

import React from 'react';

const parseInline = (text: string): React.ReactNode => {
  if (!text) return text;
  const parts = text.split(/(\*\*.*?\*\*|`.*?`|\*.*?\*)/g);
  return parts.map((part, index) => {
    if (part.startsWith('**') && part.endsWith('**')) {
      return <strong key={index}>{part.slice(2, -2)}</strong>;
    }
    if (part.startsWith('*') && part.endsWith('*')) {
      return <em key={index}>{part.slice(1, -1)}</em>;
    }
    if (part.startsWith('`') && part.endsWith('`')) {
      return (
        <code key={index} className="bg-muted px-1.5 py-0.5 rounded text-sm font-code text-primary-foreground/80 bg-primary/20">
          {part.slice(1, -1)}
        </code>
      );
    }
    return part;
  });
};

const parseMarkdownToReact = (markdown: string): React.ReactElement[] => {
  const elements: React.ReactElement[] = [];
  const lines = markdown.split('\n');
  let currentList: React.ReactElement[] = [];

  const endList = () => {
    if (currentList.length > 0) {
      elements.push(
        <ul key={`ul-${elements.length}`} className="list-disc pl-6 my-4 space-y-2">
          {currentList}
        </ul>
      );
      currentList = [];
    }
  };

  lines.forEach((line, index) => {
    if (line.startsWith('### ')) {
      endList();
      elements.push(<h3 key={index} className="text-xl font-bold mt-4 mb-2 font-headline">{parseInline(line.substring(4))}</h3>);
      return;
    }
    if (line.startsWith('## ')) {
      endList();
      elements.push(<h2 key={index} className="text-2xl font-bold mt-6 mb-3 font-headline border-b pb-2">{parseInline(line.substring(3))}</h2>);
      return;
    }
    if (line.startsWith('# ')) {
      endList();
      elements.push(<h1 key={index} className="text-3xl font-bold mt-8 mb-4 font-headline border-b pb-2">{parseInline(line.substring(2))}</h1>);
      return;
    }
    if (line.match(/^(\s*)[-*] /)) {
      currentList.push(<li key={index}>{parseInline(line.replace(/^(\s*)[-*] /, ''))}</li>);
      return;
    }
    
    endList();

    if (line.trim() === '') {
        // We can ignore empty lines between blocks
    } else {
        elements.push(<p key={index} className="my-3 leading-relaxed">{parseInline(line)}</p>);
    }
  });

  endList();
  return elements;
};

export function MarkdownPreview({ content }: { content: string }) {
  if (!content) {
    return (
      <div className="flex items-center justify-center h-full text-muted-foreground text-center p-4">
        <p>Your generated plan will appear here once you provide an idea.</p>
      </div>
    );
  }

  const reactElements = parseMarkdownToReact(content);

  return (
    <div className="prose prose-sm max-w-none text-foreground">
      {reactElements}
    </div>
  );
}
