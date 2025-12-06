
'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { useToast } from '@/hooks/use-toast';
import { useEffect } from 'react';
import { Save, Percent } from 'lucide-react';

const profitMarginSchema = z.object({
  margin: z.coerce.number().min(0, 'Margin cannot be negative.'),
});

export type ProfitMarginData = z.infer<typeof profitMarginSchema>;

export function ProfitMarginForm() {
  const { toast } = useToast();
  const form = useForm<ProfitMarginData>({
    resolver: zodResolver(profitMarginSchema),
    defaultValues: {
      margin: 25,
    },
  });

  useEffect(() => {
    try {
      const storedMargin = localStorage.getItem('profitMargin');
      if (storedMargin) {
        form.reset({ margin: parseFloat(storedMargin) });
      }
    } catch (error) {
        console.error("Could not retrieve profit margin from local storage", error);
    }
  }, [form]);

  function onSubmit(values: ProfitMarginData) {
    try {
        localStorage.setItem('profitMargin', values.margin.toString());
        toast({
          title: 'Profit Margin Saved',
          description: `The default margin has been set to ${values.margin}%.`,
        });
    } catch (error) {
        toast({
            title: 'Error Saving',
            description: 'Could not save the profit margin.',
            variant: 'destructive',
        });
    }
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
        <div className="max-w-xs">
            <FormField
            control={form.control}
            name="margin"
            render={({ field }) => (
                <FormItem>
                <FormLabel>Default Profit Margin (%)</FormLabel>
                <div className="relative">
                    <FormControl>
                        <Input type="number" step="0.1" {...field} className="pl-8" />
                    </FormControl>
                    <Percent className="absolute left-2 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                </div>
                <FormMessage />
                </FormItem>
            )}
            />
        </div>
        <Button type="submit">
            <Save className='mr-2' />
            Save Margin
        </Button>
      </form>
    </Form>
  );
}
