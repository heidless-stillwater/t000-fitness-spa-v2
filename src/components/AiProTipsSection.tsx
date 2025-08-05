'use client';

import { useState } from 'react';
import { useForm, type SubmitHandler } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import {
  generateFitnessTip,
  type GenerateFitnessTipOutput,
} from '@/ai/flows/generate-fitness-tip';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Loader2, Sparkles } from 'lucide-react';
import { Skeleton } from '@/components/ui/skeleton';

const FormSchema = z.object({
  fitnessLevel: z.string().min(1, 'Please select your fitness level.'),
  goal: z.string().min(1, 'Please select your goal.'),
  exerciseType: z.string().min(1, 'Please select your preferred exercise.'),
});

type FormValues = z.infer<typeof FormSchema>;

export default function AiProTipsSection() {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<GenerateFitnessTipOutput | null>(null);

  const form = useForm<FormValues>({
    resolver: zodResolver(FormSchema),
    defaultValues: {
      fitnessLevel: '',
      goal: '',
      exerciseType: '',
    },
  });

  const onSubmit: SubmitHandler<FormValues> = async (data) => {
    setLoading(true);
    setResult(null);
    try {
      const tipResult = await generateFitnessTip(data);
      setResult(tipResult);
    } catch (error) {
      console.error('Error generating fitness tip:', error);
      // Here you could use a toast to show an error message to the user
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="pro-tips" className="py-16 md:py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="font-headline text-4xl md:text-5xl font-bold text-primary">
            Get Your AI-Powered Fitness Tip
          </h2>
          <p className="mt-4 text-lg text-muted-foreground max-w-3xl mx-auto">
            Select your current fitness level, primary goal, and preferred workout style to receive a personalized, actionable tip from our AI coach.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-start">
          <Card className="shadow-lg">
            <CardHeader>
              <CardTitle>Tell us about yourself</CardTitle>
              <CardDescription>Fill out the form to get your custom tip.</CardDescription>
            </CardHeader>
            <CardContent>
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                  <FormField
                    control={form.control}
                    name="fitnessLevel"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Fitness Level</FormLabel>
                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                          <FormControl>
                            <SelectTrigger>
                              <SelectValue placeholder="Select your level" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            <SelectItem value="beginner">Beginner</SelectItem>
                            <SelectItem value="intermediate">Intermediate</SelectItem>
                            <SelectItem value="advanced">Advanced</SelectItem>
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="goal"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Primary Goal</FormLabel>
                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                          <FormControl>
                            <SelectTrigger>
                              <SelectValue placeholder="Select your goal" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            <SelectItem value="weight loss">Weight Loss</SelectItem>
                            <SelectItem value="muscle gain">Muscle Gain</SelectItem>
                            <SelectItem value="general fitness">General Fitness</SelectItem>
                             <SelectItem value="endurance">Improve Endurance</SelectItem>
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="exerciseType"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Preferred Exercise</FormLabel>
                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                          <FormControl>
                            <SelectTrigger>
                              <SelectValue placeholder="Select exercise type" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            <SelectItem value="cardio">Cardio (Running, Cycling)</SelectItem>
                            <SelectItem value="strength training">Strength Training</SelectItem>
                            <SelectItem value="yoga">Yoga / Flexibility</SelectItem>
                             <SelectItem value="bodyweight">Bodyweight Exercises</SelectItem>
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <Button type="submit" className="w-full" size="lg" disabled={loading}>
                    {loading ? (
                      <>
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                        Generating...
                      </>
                    ) : (
                      'Get My Tip'
                    )}
                  </Button>
                </form>
              </Form>
            </CardContent>
          </Card>
          
          <Card className="bg-primary text-primary-foreground shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Sparkles />
                Your Pro Tip
              </CardTitle>
            </CardHeader>
            <CardContent className="min-h-[200px]">
              {loading && (
                <div className="space-y-4">
                  <Skeleton className="h-4 w-full bg-primary/20" />
                  <Skeleton className="h-4 w-full bg-primary/20" />
                  <Skeleton className="h-4 w-3/4 bg-primary/20" />
                </div>
              )}
              {result && !loading && (
                 <p className="text-lg font-medium">{result.tip}</p>
              )}
              {!result && !loading && (
                <p className="text-primary-foreground/70">Your personalized tip will appear here once you fill out the form.</p>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
