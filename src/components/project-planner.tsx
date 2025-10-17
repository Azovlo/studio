'use client';

import { useActionState, useEffect, useState } from 'react';
import { useFormStatus } from 'react-dom';
import type { ActionState } from '@/app/actions';
import { generatePlanAction } from '@/app/actions';
import { useToast } from '@/hooks/use-toast';

import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { MarkdownPreview } from '@/components/markdown-preview';

import { Sparkles, Download, Loader2 } from 'lucide-react';

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending} className="w-full md:w-auto">
      {pending ? (
        <>
          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
          Generating...
        </>
      ) : (
        <>
          <Sparkles className="mr-2 h-4 w-4" />
          Generate Plan
        </>
      )}
    </Button>
  );
}

export function ProjectPlanner() {
  const initialState: ActionState = { markdown: null, error: null, key: 0 };
  const [state, formAction] = useActionState(generatePlanAction, initialState);

  const [markdownContent, setMarkdownContent] = useState('');
  const { toast } = useToast();

  useEffect(() => {
    if (state.markdown) {
      setMarkdownContent(state.markdown);
    }
    if (state.error) {
      toast({
        variant: 'destructive',
        title: 'Error',
        description: state.error,
      });
    }
  }, [state]);

  const handleSave = () => {
    if (!markdownContent) return;
    const blob = new Blob([markdownContent], { type: 'text/markdown;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'project-plan.md';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
      <Card>
        <CardHeader>
          <CardTitle className="font-headline">Project Idea</CardTitle>
          <CardDescription>
            Describe your project, and we'll generate a plan for you.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form action={formAction} className="space-y-6">
            <div className="grid w-full gap-1.5">
              <Label htmlFor="projectIdea">Your brilliant idea</Label>
              <Textarea
                placeholder="e.g., A mobile app to track personal reading habits and share book recommendations with friends."
                id="projectIdea"
                name="projectIdea"
                required
                rows={8}
              />
            </div>
            <SubmitButton />
          </form>
        </CardContent>
      </Card>
      
      <Card className="min-h-[445px] flex flex-col">
        <CardHeader className="flex flex-row items-center justify-between">
            <div>
                <CardTitle className="font-headline">Generated Plan</CardTitle>
                <CardDescription>
                    Preview of your AI-generated project plan.
                </CardDescription>
            </div>
            <Button
                variant="outline"
                size="sm"
                onClick={handleSave}
                disabled={!markdownContent}
            >
                <Download className="mr-2 h-4 w-4" />
                Save
            </Button>
        </CardHeader>
        <CardContent className="flex-grow">
            <div className="border rounded-lg p-4 h-full overflow-y-auto bg-background/50">
                <MarkdownPreview content={markdownContent} />
            </div>
        </CardContent>
      </Card>
    </div>
  );
}
