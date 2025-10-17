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
          Генерация...
        </>
      ) : (
        <>
          <Sparkles className="mr-2 h-4 w-4" />
          Сгенерировать план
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
        title: 'Ошибка',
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
          <CardTitle className="font-headline text-card-foreground">Идея проекта</CardTitle>
          <CardDescription className="text-card-foreground/80">
            Опишите свой проект, и мы сгенерируем для вас план.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form action={formAction} className="space-y-6">
            <div className="grid w-full gap-1.5">
              <Label htmlFor="projectIdea" className="text-card-foreground/90">Ваша гениальная идея</Label>
              <Textarea
                placeholder="например, мобильное приложение для отслеживания привычек чтения и обмена рекомендациями книг с друзьями."
                id="projectIdea"
                name="projectIdea"
                required
                rows={8}
                className="bg-white/10 placeholder:text-card-foreground/60"
              />
            </div>
            <SubmitButton />
          </form>
        </CardContent>
      </Card>
      
      <Card className="min-h-[445px] flex flex-col">
        <CardHeader className="flex flex-row items-center justify-between">
            <div>
                <CardTitle className="font-headline text-card-foreground">Сгенерированный план</CardTitle>
                <CardDescription className="text-card-foreground/80">
                    Предварительный просмотр вашего плана проекта.
                </CardDescription>
            </div>
            <Button
                variant="outline"
                size="sm"
                onClick={handleSave}
                disabled={!markdownContent}
            >
                <Download className="mr-2 h-4 w-4" />
                Сохранить
            </Button>
        </CardHeader>
        <CardContent className="flex-grow">
            <div className="border rounded-lg p-4 h-full overflow-y-auto bg-black/10">
                <MarkdownPreview content={markdownContent} />
            </div>
        </CardContent>
      </Card>
    </div>
  );
}
