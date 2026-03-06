
"use client";

import React, { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Sparkles, Loader2, Wand2 } from "lucide-react";
import { generatePoeticMongolianPhrase } from "@/ai/flows/poetic-mongolian-assistant";
import { Textarea } from "@/components/ui/textarea";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogDescription,
} from "@/components/ui/dialog";

interface PoeticAssistantProps {
  onPhraseSelected: (phrase: string) => void;
}

export function PoeticAssistant({ onPhraseSelected }: PoeticAssistantProps) {
  const [idea, setIdea] = useState("");
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);
  const [open, setOpen] = useState(false);

  const handleGenerate = async () => {
    if (!idea) return;
    setLoading(true);
    try {
      const { poeticPhrase } = await generatePoeticMongolianPhrase({ idea });
      setResult(poeticPhrase);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const usePhrase = () => {
    onPhraseSelected(result);
    setOpen(false);
    setResult("");
    setIdea("");
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button variant="outline" className="gap-2 border-primary/30 hover:border-primary">
          <Wand2 className="w-4 h-4" />
          Яруу найргийн туслах
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle className="text-2xl font-headline text-primary">Яруу найргийн туслах</DialogTitle>
          <DialogDescription>
            Өөрийн бодлоо энд бичнэ үү. Би танд хамгийн гоё үгсийг олж өгье.
          </DialogDescription>
        </DialogHeader>
        <div className="space-y-4 py-4">
          <div className="space-y-2">
            <label className="text-sm font-medium">Таны санаа:</label>
            <Textarea
              placeholder="Жишээ нь: Хайр, гоо үзэсгэлэн, Мартын 8..."
              value={idea}
              onChange={(e) => setIdea(e.target.value)}
              className="resize-none h-24"
            />
          </div>
          <Button 
            onClick={handleGenerate} 
            disabled={loading || !idea} 
            className="w-full gap-2"
          >
            {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Sparkles className="w-4 h-4" />}
            Үүсгэх
          </Button>

          {result && (
            <div className="mt-4 p-4 rounded-lg bg-accent/20 border border-accent">
              <p className="text-sm font-headline italic leading-relaxed text-foreground">
                "{result}"
              </p>
              <Button onClick={usePhrase} className="w-full mt-4" variant="secondary">
                Энэ үгийг ашиглах
              </Button>
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
