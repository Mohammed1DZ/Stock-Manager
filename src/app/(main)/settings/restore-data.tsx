'use client';

import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { useCollection, useFirestore, useMemoFirebase } from '@/firebase';
import { collection, query, where, doc, updateDoc, Timestamp } from 'firebase/firestore';
import type { Product } from '@/lib/types';
import { useToast } from '@/hooks/use-toast';
import { RotateCcw } from 'lucide-react';

export function RestoreData() {
  const firestore = useFirestore();
  const { toast } = useToast();

  const deletedProductsQuery = useMemoFirebase(() => {
    if (!firestore) return null;
    // Query for documents where 'deletedAt' is not null.
    return query(collection(firestore, 'products'), where('deletedAt', '!=', null));
  }, [firestore]);

  const { data: deletedProducts, isLoading, error } = useCollection<Product>(deletedProductsQuery);

  const handleRestore = async (productId: string) => {
    if (!firestore) return;
    const productRef = doc(firestore, 'products', productId);
    try {
      await updateDoc(productRef, {
        deletedAt: null,
      });
      toast({
        title: 'Product Restored',
        description: 'The product has been successfully restored to your inventory.',
      });
    } catch (err) {
      console.error('Error restoring product:', err);
      toast({
        title: 'Error',
        description: 'Could not restore the product. Please try again.',
        variant: 'destructive',
      });
    }
  };

  const formatDate = (timestamp: Timestamp | Date | null | undefined) => {
    if (!timestamp) return 'N/A';
    const date = (timestamp as Timestamp).toDate ? (timestamp as Timestamp).toDate() : new Date(timestamp as Date);
    return date.toLocaleDateString();
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Restore Deleted Data</CardTitle>
        <CardDescription>
          Here you can find products that have been deleted. You can restore them to your active inventory.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="border rounded-md">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Product Name</TableHead>
                <TableHead>Reference</TableHead>
                <TableHead>Date Deleted</TableHead>
                <TableHead className="text-right">Action</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {isLoading && (
                <TableRow>
                  <TableCell colSpan={4} className="text-center">
                    Loading deleted products...
                  </TableCell>
                </TableRow>
              )}
              {!isLoading && (!deletedProducts || deletedProducts.length === 0) && (
                <TableRow>
                  <TableCell colSpan={4} className="text-center text-muted-foreground">
                    No deleted products found.
                  </TableCell>
                </TableRow>
              )}
              {deletedProducts?.map((product) => (
                <TableRow key={product.id}>
                  <TableCell className="font-medium">{product.name}</TableCell>
                  <TableCell>{product.reference}</TableCell>
                  <TableCell>{formatDate(product.deletedAt)}</TableCell>
                  <TableCell className="text-right">
                    <Button variant="outline" size="sm" onClick={() => handleRestore(product.id)}>
                      <RotateCcw className="mr-2 h-4 w-4" />
                      Restore
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </CardContent>
    </Card>
  );
}
