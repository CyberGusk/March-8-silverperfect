
"use client";

import React, { useState } from 'react';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Card, CardContent } from '@/components/ui/card';
import { PoeticAssistant } from './PoeticAssistant';
import { Heart, Flower, Sparkles } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

export function GreetingCard() {
  const [message, setMessage] = useState("Энэхүү баярт өдрийн мэндийг хайрт Силверперфект чамдаа хүргэе. Чи минь миний амьдралын хамгийн тод гэрэл, хамгийн нандин эрдэнэ билээ.");
  const [imageUrl, setImageUrl] = useState(PlaceHolderImages.find(img => img.id === 'silver-perfect-photo')?.imageUrl || "");

  return (
    <div className="w-full max-w-4xl mx-auto px-4 py-12 relative z-10 flex flex-col items-center gap-8">
      <div className="text-center space-y-2 animate-in fade-in slide-in-from-top duration-1000">
        <h1 className="text-4xl md:text-6xl font-headline font-bold text-primary shimmer-text">
          Олон улсын эмэгтэйчүүдийн эрхийг хамгаалах өдөр
        </h1>
        <p className="text-lg md:text-xl text-muted-foreground font-medium italic">
          Хайрт Силверперфектэд зориулав
        </p>
      </div>

      <Card className="w-full overflow-hidden shadow-2xl border-none ring-1 ring-primary/10 bg-white/80 backdrop-blur-sm animate-in zoom-in fade-in duration-1000 delay-200">
        <div className="flex flex-col md:flex-row min-h-[500px]">
          {/* Photo Side */}
          <div className="relative w-full md:w-1/2 min-h-[300px] md:min-h-full overflow-hidden group">
            <Image
              src={imageUrl}
              alt="Silverperfect"
              fill
              className="object-cover transition-transform duration-700 group-hover:scale-105"
              priority
              data-ai-hint="beautiful woman portrait"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-primary/30 to-transparent" />
            <div className="absolute bottom-4 left-4 flex gap-2">
              <Sparkles className="text-white/80 w-5 h-5 animate-pulse" />
              <Heart className="text-white/80 w-5 h-5 animate-bounce delay-75" />
            </div>
          </div>

          {/* Content Side */}
          <div className="w-full md:w-1/2 p-8 md:p-12 flex flex-col justify-center items-center text-center space-y-8 bg-pale-blush relative">
            <div className="absolute top-4 right-4 text-primary/20">
              <Flower size={48} />
            </div>
            
            <div className="space-y-6 w-full">
              <div className="flex justify-center">
                <Heart className="text-primary w-8 h-8 fill-current" />
              </div>
              
              <div className="relative">
                <p className="text-xl md:text-2xl font-headline leading-loose text-foreground/90 animate-in fade-in duration-1000 delay-500">
                  {message}
                </p>
              </div>

              <div className="pt-8 flex flex-col items-center gap-4">
                <div className="h-px w-24 bg-primary/20" />
                <p className="text-sm font-medium text-muted-foreground uppercase tracking-widest">
                  Үүрд хайрлах нэгнээс нь
                </p>
              </div>
            </div>
          </div>
        </div>
      </Card>

      {/* Editor Controls */}
      <div className="w-full max-w-2xl bg-white/50 backdrop-blur-md p-6 rounded-2xl border border-primary/10 shadow-lg space-y-6 animate-in slide-in-from-bottom duration-1000 delay-500">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <h2 className="text-lg font-headline font-semibold text-primary flex items-center gap-2">
            <Sparkles className="w-4 h-4" />
            Мэндчилгээг өөрчлөх
          </h2>
          <PoeticAssistant onPhraseSelected={setMessage} />
        </div>
        
        <div className="grid gap-6 md:grid-cols-2">
          <div className="space-y-2">
            <Label className="text-sm">Зургийн холбоос (URL):</Label>
            <Input 
              value={imageUrl} 
              onChange={(e) => setImageUrl(e.target.value)}
              placeholder="Зургийн хаягаа оруулна уу..."
              className="bg-white/50 border-primary/20"
            />
          </div>
          <div className="space-y-2">
            <Label className="text-sm">Зурвас:</Label>
            <Input 
              value={message} 
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Зурвасаа бичнэ үү..."
              className="bg-white/50 border-primary/20"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
