import { PageHeader } from '@/components/page-header';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Upload, File, Info } from 'lucide-react';
import React from 'react';
import { AddProductForm } from './add-product-form';
import { Button } from '@/components/ui/button';

export default function AddProductPage() {
  return (
    <div className="flex flex-col h-full">
      <PageHeader
        title="Add New Product"
        description="Manually add a single product or import multiple products from a file."
      />
      <main className="flex-1 overflow-auto p-4 sm:p-6 grid md:grid-cols-2 gap-6 items-start">
        <Card>
            <CardHeader>
                <CardTitle>Manual Entry</CardTitle>
                <CardDescription>Fill out the form to add one product to your inventory.</CardDescription>
            </CardHeader>
            <CardContent>
                <AddProductForm />
            </CardContent>
        </Card>
        <div className='space-y-6'>
            <Card>
                <CardHeader>
                    <CardTitle>Batch Import</CardTitle>
                    <CardDescription>Import products in bulk using an Excel or CSV file.</CardDescription>
                </CardHeader>
                <CardContent className="flex flex-col items-center justify-center gap-4 text-center border-2 border-dashed border-muted-foreground/30 rounded-lg p-12">
                     <div className="p-3 bg-muted rounded-full">
                        <Upload className="w-8 h-8 text-muted-foreground" />
                    </div>
                    <p className="text-muted-foreground">Drag & drop your file here or click to browse</p>
                    <Button variant="outline">Select File</Button>
                </CardContent>
            </Card>
            <Alert>
                <Info className="h-4 w-4" />
                <AlertTitle>File Format Instructions</AlertTitle>
                <AlertDescription>
                    <p>
                        Please ensure your file has the columns in the following order: <br />
                        <code className="font-mono text-sm bg-muted px-1 py-0.5 rounded">
                            Designation, Reference, Brand, Quantity, Purchase Price
                        </code>
                    </p>
                </AlertDescription>
            </Alert>
        </div>
      </main>
    </div>
  );
}
