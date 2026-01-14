"use client";

import { useState, useTransition } from "react";
import { useForm } from "react-hook-form";
import Image from "next/image";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { getQuizRecommendationsAction } from "@/lib/actions";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Form, FormField, FormItem, FormControl, FormLabel } from "@/components/ui/form";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Progress } from "@/components/ui/progress";
import { Loader2, Wand2 } from "lucide-react";
import { cn } from "@/lib/utils";

const quizSchema = z.object({
  room: z.string().min(1, "Please select a room."),
  palette: z.string().min(1, "Please select a palette."),
  style: z.string().min(1, "Please select a style."),
  vibe: z.string().min(1, "Please select a vibe."),
});

type QuizValues = z.infer<typeof quizSchema>;

const quizQuestions = [
  {
    id: "room",
    question: "First, which room are you envisioning?",
    options: ["Living Room", "Bedroom", "Kitchen", "Bathroom", "Office"],
  },
  {
    id: "palette",
    question: "Which color palette resonates with you?",
    options: [
      { name: "Warm Neutrals", imgId: "quiz-palette-warm" },
      { name: "Cool & Calm", imgId: "quiz-palette-cool" },
      { name: "Earthy Tones", imgId: "quiz-palette-earthy" },
    ],
  },
  {
    id: "style",
    question: "Which of these styles best describes your taste?",
    options: [
      { name: "Modern Minimalist", imgId: "quiz-style-minimalist" },
      { name: "Bohemian Chic", imgId: "quiz-style-bohemian" },
      { name: "Industrial Loft", imgId: "quiz-style-industrial" },
      { name: "Scandinavian", imgId: "quiz-style-scandinavian" },
    ],
  },
  {
    id: "vibe",
    question: "Finally, how do you want the space to feel?",
    options: ["Cozy and inviting", "Sleek and sophisticated", "Bright and airy", "Bold and dramatic"],
  },
] as const;

export default function StyleQuiz() {
  const [currentStep, setCurrentStep] = useState(0);
  const [isPending, startTransition] = useTransition();
  const [recommendations, setRecommendations] = useState("");
  const [showResults, setShowResults] = useState(false);

  const form = useForm<QuizValues>({
    resolver: zodResolver(quizSchema),
    defaultValues: { room: "", palette: "", style: "", vibe: "" },
  });

  const onSubmit = (data: QuizValues) => {
    const answers = `
      Room: ${data.room},
      Color Palette: ${data.palette},
      Style: ${data.style},
      Vibe: ${data.vibe}
    `;

    startTransition(async () => {
      const result = await getQuizRecommendationsAction(answers);
      if (result.success && result.data) {
        setRecommendations(result.data);
        setShowResults(true);
      } else {
        // Handle error, maybe show a toast
        console.error(result.error);
      }
    });
  };

  const currentQuestion = quizQuestions[currentStep];

  const nextStep = async () => {
    const field = currentQuestion.id;
    const isValid = await form.trigger(field);
    if (isValid) {
      if (currentStep < quizQuestions.length - 1) {
        setCurrentStep(currentStep + 1);
      } else {
        form.handleSubmit(onSubmit)();
      }
    }
  };

  const prevStep = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };
  
  const progress = ((currentStep + 1) / quizQuestions.length) * 100;

  return (
    <Card className="w-full max-w-4xl mx-auto">
      <CardContent className="p-8">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Find Your Interior Design Style</h2>
          <p className="mt-4 text-lg text-muted-foreground">Answer a few questions to get personalized recommendations from our AI designer.</p>
        </div>
        
        <Progress value={progress} className="mb-8" />

        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
            <FormField
              control={form.control}
              name={currentQuestion.id}
              render={({ field }) => (
                <FormItem className="space-y-4">
                  <FormLabel className="text-center text-xl font-semibold block">{currentQuestion.question}</FormLabel>
                  <FormControl>
                    <RadioGroup
                      onValueChange={field.onChange}
                      defaultValue={field.value}
                      className={cn(
                        "grid gap-4",
                        typeof currentQuestion.options[0] === 'object' ? "grid-cols-1 sm:grid-cols-2 lg:grid-cols-4" : "grid-cols-1 sm:grid-cols-2"
                      )}
                    >
                      {currentQuestion.options.map((option: any) => {
                        const optionValue = typeof option === 'string' ? option : option.name;
                        const image = typeof option === 'object' ? PlaceHolderImages.find(p => p.id === option.imgId) : null;
                        
                        return (
                          <FormItem key={optionValue}>
                            <FormControl>
                              <RadioGroupItem value={optionValue} className="sr-only" />
                            </FormControl>
                            <FormLabel
                              className={cn(
                                "block cursor-pointer rounded-lg border-2 p-4 transition-all hover:border-primary",
                                field.value === optionValue ? "border-primary bg-secondary" : "border-border"
                              )}
                            >
                              {image ? (
                                <div className="space-y-2">
                                  <Image
                                    src={image.imageUrl}
                                    alt={image.description}
                                    width={400}
                                    height={300}
                                    className="rounded-md object-cover"
                                    data-ai-hint={image.imageHint}
                                  />
                                  <span className="block text-center font-medium">{option.name}</span>
                                </div>
                              ) : (
                                <div className="text-center font-medium">{optionValue}</div>
                              )}
                            </FormLabel>
                          </FormItem>
                        );
                      })}
                    </RadioGroup>
                  </FormControl>
                </FormItem>
              )}
            />
          </form>
        </Form>
        
        <div className="mt-8 flex justify-between">
          <Button variant="outline" onClick={prevStep} disabled={currentStep === 0}>
            Previous
          </Button>
          <Button onClick={nextStep} disabled={isPending}>
            {isPending ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Generating...
              </>
            ) : currentStep === quizQuestions.length - 1 ? (
              <>
                Get My Style
                <Wand2 className="ml-2 h-4 w-4" />
              </>
            ) : (
              "Next"
            )}
          </Button>
        </div>

        <Dialog open={showResults} onOpenChange={setShowResults}>
          <DialogContent className="sm:max-w-2xl">
            <DialogHeader>
              <DialogTitle className="text-2xl">Your Personalized Style Recommendations</DialogTitle>
              <DialogDescription>
                Based on your answers, here are some ideas to get you started.
              </DialogDescription>
            </DialogHeader>
            <div className="prose prose-sm max-w-none max-h-[60vh] overflow-y-auto pr-4 font-body">
              {recommendations.split('\n').map((paragraph, i) => (
                <p key={i}>{paragraph}</p>
              ))}
            </div>
          </DialogContent>
        </Dialog>
      </CardContent>
    </Card>
  );
}
