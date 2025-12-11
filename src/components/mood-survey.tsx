"use client";

import { useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { cn } from "@/lib/utils";
import type { SurveyData, Mood, Reason, Goal } from "@/lib/types";
import { moodOptions, reasonOptions, goalOptions } from "@/lib/survey-options";

import { Button } from "@/components/ui/button";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { ArrowLeft } from "lucide-react";

const formSchema = z.object({
  mood: z.enum(moodOptions.map((o) => o.value) as [Mood, ...Mood[]], {
    required_error: "Anda harus memilih suasana hati Anda.",
  }),
  reason: z.enum(reasonOptions.map((o) => o.value) as [Reason, ...Reason[]], {
    required_error: "Anda harus memilih alasan.",
  }).optional(),
  goal: z.enum(goalOptions.map((o) => o.value) as [Goal, ...Goal[]], {
    required_error: "Anda harus memilih tujuan menonton.",
  }),
});

interface MoodSurveyProps {
  onSurveyComplete: (data: SurveyData) => void;
}

export default function MoodSurvey({ onSurveyComplete }: MoodSurveyProps) {
  const [step, setStep] = useState(1);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
  });

  async function handleNextStep() {
    let isValid = false;
    if (step === 1) {
      isValid = await form.trigger("mood");
      if (isValid) {
        const mood = form.getValues("mood");
        if (mood === 'netral/tenang' || mood === 'bosan') {
          form.setValue("reason", "Tidak Ada Alasan Khusus"); 
          setStep(3);
        } else {
          setStep(2);
        }
      }
    } else if (step === 2) {
      isValid = await form.trigger("reason");
      if (isValid) {
        setStep(3);
      }
    }
  }

  function handlePrevStep() {
    const mood = form.getValues("mood");
    if ((mood === 'netral/tenang' || mood === 'bosan') && step === 3) {
      setStep(1);
    } else if (step > 1) {
      setStep(step - 1);
    }
  }

  const progressValue = (step / 3) * 100;

  return (
    <Card className="max-w-2xl mx-auto shadow-lg overflow-hidden">
      <CardHeader className="text-center bg-card">
        <CardTitle className="text-3xl font-headline">Temukan Film Sempurna Anda</CardTitle>
        <CardDescription>Jawab beberapa pertanyaan singkat untuk mendapatkan rekomendasi film pribadi.</CardDescription>
        <Progress value={progressValue} className="w-full mt-4" />
      </CardHeader>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSurveyComplete as any)}>
          <CardContent className="p-6 md:p-8 min-h-[300px]">
            {step === 1 && (
              <div className="animate-in fade-in-0 slide-in-from-right-5 duration-500">
                <FormField
                  control={form.control}
                  name="mood"
                  render={({ field }) => (
                    <FormItem className="space-y-4">
                      <FormLabel className="text-xl font-semibold text-center block">Bagaimana perasaan Anda saat ini?</FormLabel>
                      <FormControl>
                        <RadioGroup onValueChange={field.onChange} defaultValue={field.value} className="grid grid-cols-2 md:grid-cols-3 gap-4">
                          {moodOptions.map((option) => (
                            <FormItem key={option.value} className="flex-1">
                              <FormControl>
                                <RadioGroupItem value={option.value} className="sr-only" />
                              </FormControl>
                              <FormLabel
                                className={cn(
                                  "flex flex-col items-center justify-center p-4 border-2 rounded-lg cursor-pointer hover:border-primary transition-colors",
                                  field.value === option.value && "border-primary bg-primary/10"
                                )}
                              >
                                <option.icon className="w-8 h-8 mb-2 text-primary" />
                                <span className="font-semibold">{option.label}</span>
                              </FormLabel>
                            </FormItem>
                          ))}
                        </RadioGroup>
                      </FormControl>
                      <FormMessage className="text-center" />
                    </FormItem>
                  )}
                />
              </div>
            )}
            {step === 2 && (
              <div className="animate-in fade-in-0 slide-in-from-right-5 duration-500">
                <FormField
                  control={form.control}
                  name="reason"
                  render={({ field }) => (
                    <FormItem className="space-y-4">
                      <FormLabel className="text-xl font-semibold text-center block">Apa yang menjadi pemicunya?</FormLabel>
                       <FormControl>
                        <RadioGroup onValueChange={field.onChange} defaultValue={field.value} className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          {reasonOptions.map((option) => (
                             <FormItem key={option.value} className="flex-1">
                                <FormControl>
                                  <RadioGroupItem value={option.value} className="sr-only" />
                                </FormControl>
                                <FormLabel className={cn("flex items-center p-4 border-2 rounded-lg cursor-pointer hover:border-primary transition-colors", field.value === option.value && "border-primary bg-primary/10")}>
                                    <option.icon className="w-8 h-8 mr-4 text-primary shrink-0" />
                                    <div>
                                        <p className="font-semibold">{option.label}</p>
                                        <p className="text-sm text-muted-foreground">{option.description}</p>
                                    </div>
                                </FormLabel>
                              </FormItem>
                          ))}
                        </RadioGroup>
                      </FormControl>
                      <FormMessage className="text-center" />
                    </FormItem>
                  )}
                />
              </div>
            )}
            {step === 3 && (
              <div className="animate-in fade-in-0 slide-in-from-right-5 duration-500">
                <FormField
                  control={form.control}
                  name="goal"
                  render={({ field }) => (
                    <FormItem className="space-y-4">
                      <FormLabel className="text-xl font-semibold text-center block">Apa yang ingin Anda rasakan setelah menonton?</FormLabel>
                      <FormControl>
                        <RadioGroup onValueChange={field.onChange} defaultValue={field.value} className="grid grid-cols-1 md:grid-cols-2 gap-4">
                           {goalOptions.map((option) => (
                             <FormItem key={option.value} className="flex-1">
                                <FormControl>
                                  <RadioGroupItem value={option.value} className="sr-only" />
                                </FormControl>
                                <FormLabel className={cn("flex items-center p-4 border-2 rounded-lg cursor-pointer hover:border-primary transition-colors", field.value === option.value && "border-primary bg-primary/10")}>
                                    <option.icon className="w-7 h-7 mr-4 text-primary" />
                                    <span className="font-semibold">{option.label}</span>
                                </FormLabel>
                              </FormItem>
                          ))}
                        </RadioGroup>
                      </FormControl>
                      <FormMessage className="text-center" />
                    </FormItem>
                  )}
                />
              </div>
            )}
          </CardContent>
          <CardFooter className="flex justify-between p-6 bg-muted/50">
            <Button type="button" variant="outline" onClick={handlePrevStep} disabled={step === 1} className="flex items-center gap-2">
              <ArrowLeft />
              Kembali
            </Button>
            {step < 3 && (
              <Button type="button" onClick={handleNextStep} size="lg">
                Lanjut
              </Button>
            )}
            {step === 3 && (
              <Button type="submit" size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90">
                Dapatkan Rekomendasi
              </Button>
            )}
          </CardFooter>
        </form>
      </Form>
    </Card>
  );
}
