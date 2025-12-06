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
import { Loader2, PackagePlus } from 'lucide-react';
import { generateProductImage } from '@/ai/flows/generate-product-image';
import type { Product } from '@/lib/types';
import { useState } from 'react';
import { addDocumentNonBlocking, useFirestore } from '@/firebase';
import { collection } from 'firebase/firestore';

const formSchema = z.object({
  designation: z.string().min(2, {
    message: 'Designation must be at least 2 characters.',
  }),
  reference: z.string().min(2, {
    message: 'Reference must be at least 2 characters.',
  }),
  brand: z.string().min(1, { message: 'Marque is required.' }),
  quantity: z.coerce.number().int().positive({ message: 'Quantity must be a positive number.' }),
  purchasePrice: z.coerce.number().positive({ message: 'Purchase price must be positive.' }),
});

interface AddProductFormProps {
    onSuccess: () => void;
}

export function AddProductForm({ onSuccess }: AddProductFormProps) {
  const { toast } = useToast();
  const [isLoading, setIsLoading] = useState(false);
  const firestore = useFirestore();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      designation: '',
      reference: '',
      brand: '',
      quantity: 0,
      purchasePrice: 0,
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsLoading(true);
    toast({
      title: 'Generating Product Image...',
      description: 'The AI is creating an image for your new product. Please wait.',
    });
    try {
      const imageResult = await generateProductImage({
        productName: values.designation,
        brand: values.brand,
      });

      const newProduct: Omit<Product, 'id'> = {
        name: values.designation,
        reference: values.reference,
        brand: values.brand,
        stock: values.quantity,
        purchasePrice: values.purchasePrice,
        price: values.purchasePrice * 1.25, // Assuming 25% markup
        image: imageResult.imageUrl,
      }
      
      const productsCollection = collection(firestore, 'products');
      addDocumentNonBlocking(productsCollection, newProduct);

      toast({
        title: 'Product Added!',
        description: `${values.designation} has been added to the inventory.`,
      });
      form.reset();
      onSuccess();
    } catch (error) {
      console.error("Failed to generate product image or add product", error);
      toast({
        title: 'Operation Failed',
        description: 'Could not create an image or add the product. Please try again.',
        variant: 'destructive',
      });
    } finally {
        setIsLoading(false);
    }
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
        <FormField
          control={form.control}
          name="designation"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Désignation</FormLabel>
              <FormControl>
                <Input placeholder="e.g., Excavator Bucket" {...field} disabled={isLoading} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="reference"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Référence</FormLabel>
              <FormControl>
                <Input placeholder="e.g., EB-HD-001" {...field} disabled={isLoading} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="brand"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Marque</FormLabel>
              <FormControl>
                <Input placeholder="e.g., CAT" {...field} disabled={isLoading} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <FormField
            control={form.control}
            name="quantity"
            render={({ field }) => (
                <FormItem>
                <FormLabel>Qté Reservée</FormLabel>
                <FormControl>
                    <Input type="number" {...field} disabled={isLoading} />
                </FormControl>
                <FormMessage />
                </FormItem>
            )}
            />
            <FormField
            control={form.control}
            name="purchasePrice"
            render={({ field }) => (
                <FormItem>
                <FormLabel>PRIX ACHAT ($)</FormLabel>
                <FormControl>
                    <Input type="number" step="0.01" {...field} disabled={isLoading} />
                </FormControl>
                <FormMessage />
                </FormItem>
            )}
            />
        </div>
        <Button type="submit" className='w-full' disabled={isLoading}>
            {isLoading ? (
                <>
                    <Loader2 className="animate-spin" />
                    Generating Image...
                </>
            ) : (
                <>
                    <PackagePlus />
                    Add Product
                </>
            )}
        </Button>
      </form>
    </Form>
  );
}
