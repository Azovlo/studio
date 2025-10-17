'use client';

import React from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import rehypeRaw from 'rehype-raw';

export function MarkdownPreview({ content }: { content: string }) {
  if (!content) {
    return (
      <div className="flex items-center justify-center h-full text-card-foreground/80 text-center p-4">
        <p>Ваш сгенерированный план появится здесь, как только вы поделитесь идеей.</p>
      </div>
    );
  }

  return (
    <div className="prose prose-sm dark:prose-invert max-w-none text-card-foreground">
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        rehypePlugins={[rehypeRaw]}
        components={{
          h1: ({node, ...props}) => <h1 className="text-3xl font-bold mt-8 mb-4 font-headline border-b pb-2 border-card-foreground/20" {...props} />,
          h2: ({node, ...props}) => <h2 className="text-2xl font-bold mt-6 mb-3 font-headline border-b pb-2 border-card-foreground/20" {...props} />,
          h3: ({node, ...props}) => <h3 className="text-xl font-bold mt-4 mb-2 font-headline" {...props} />,
          p: ({node, ...props}) => <p className="my-3 leading-relaxed" {...props} />,
          ul: ({node, ...props}) => <ul className="list-disc pl-6 my-4 space-y-2" {...props} />,
          ol: ({node, ...props}) => <ol className="list-decimal pl-6 my-4 space-y-2" {...props} />,
          li: ({node, ...props}) => <li className="my-1" {...props} />,
          code: ({node, inline, ...props}) => 
            inline ? (
              <code className="bg-black/20 px-1.5 py-0.5 rounded text-sm font-code text-white/80" {...props} />
            ) : (
              <pre className="bg-black/20 p-4 rounded-md overflow-x-auto">
                <code className="font-code text-sm" {...props} />
              </pre>
            ),
          table: ({node, ...props}) => <table className="w-full my-4 border-collapse border border-white/20" {...props} />,
          th: ({node, ...props}) => <th className="border border-white/20 px-4 py-2 text-left font-bold" {...props} />,
          td: ({node, ...props}) => <td className="border border-white/20 px-4 py-2" {...props} />,
        }}
      >
        {content}
      </ReactMarkdown>
    </div>
  );
}
