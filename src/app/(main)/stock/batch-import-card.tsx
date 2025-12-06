'use client';

import React, { useState, useRef, useCallback } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Upload, FileText, X, Loader2 } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { cn } from '@/lib/utils';
import type { Product } from '@/lib/types';
import { generateProductImage } from '@/ai/flows/generate-product-image';
import { useFirestore, addDocumentNonBlocking } from '@/firebase';
import { collection } from 'firebase/firestore';


interface BatchImportCardProps {
  onProductsAdded: () => void;
}


export function BatchImportCard({ onProductsAdded }: BatchImportCardProps) {
  const [file, setFile] = useState<File | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { toast } = useToast();
  const firestore = useFirestore();

  const handleFileSelect = (selectedFile: File | null) => {
    if (selectedFile) {
      if (!['text/csv', 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet', 'application/vnd.ms-excel'].includes(selectedFile.type)) {
        toast({
            title: "Invalid File Type",
            description: "Please upload a CSV or Excel file.",
            variant: "destructive"
        });
        return;
      }
      setFile(selectedFile);
    }
  };

  const onButtonClick = () => {
    fileInputRef.current?.click();
  };

  const onFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    handleFileSelect(e.target.files ? e.target.files[0] : null);
  };
  
  const onDragEnter = useCallback((e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(true);
  }, []);

  const onDragLeave = useCallback((e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
  }, []);

  const onDragOver = useCallback((e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
  }, []);

  const onDrop = useCallback((e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
    handleFileSelect(e.dataTransfer.files ? e.dataTransfer.files[0] : null);
  }, []);
  
  const handleRemoveFile = () => {
      setFile(null);
  }

  const handleUpload = async () => {
    if (!file) return;
    setIsLoading(true);
    toast({
        title: "Upload Started",
        description: `Processing ${file.name} and generating images...`,
    });

    try {
        const fileContent = await file.text();
        const rows = fileContent.split('\n').slice(1); // Assuming header row
        
        const productsCollection = collection(firestore, 'products');
        let productsAddedCount = 0;

        for (const row of rows) {
            if (!row.trim()) continue;
            const [designation, reference, brand, quantity, purchasePrice] = row.split(',').map(s => s.trim());
            
            toast({
                title: `Generating image for ${designation}...`,
                description: 'Please wait while the AI creates the image.'
            });

            const imageResult = await generateProductImage({
                productName: designation,
                brand: brand,
            });

            const newProduct: Omit<Product, 'id'> = {
                name: designation,
                reference: reference,
                brand: brand,
                stock: parseInt(quantity, 10),
                purchasePrice: parseFloat(purchasePrice),
                price: parseFloat(purchasePrice) * 1.25, // 25% markup
                image: imageResult.imageUrl
            };

            addDocumentNonBlocking(productsCollection, newProduct);
            productsAddedCount++;
        }
        
        onProductsAdded();
        toast({
            title: "Batch Import Successful",
            description: `${productsAddedCount} products have been added with AI-generated images.`
        });
        setFile(null);

    } catch (error) {
        console.error("Batch import failed", error);
        toast({
            title: "Batch Import Failed",
            description: "An error occurred during the batch import process.",
            variant: "destructive"
        })
    } finally {
        setIsLoading(false);
    }
  };

  return (
    <Card
        onDragEnter={onDragEnter}
        onDragLeave={onDragLeave}
        onDragOver={onDragOver}
        onDrop={onDrop}
        className={cn("transition-colors", (isDragging || isLoading) ? "border-primary bg-primary/10" : "")}
    >
      <CardHeader>
        <CardTitle>Batch Import</CardTitle>
        <CardDescription>Import products in bulk using a CSV file. The AI will generate an image for each product.</CardDescription>
      </CardHeader>
      <CardContent className="flex flex-col items-center justify-center gap-4 text-center border-2 border-dashed border-muted-foreground/30 rounded-lg p-12">
        <input type="file" ref={fileInputRef} onChange={onFileChange} className="hidden" accept=".csv" disabled={isLoading} />
        {isLoading ? (
             <div className="flex flex-col items-center gap-4 text-primary">
                <Loader2 className="w-12 h-12 animate-spin" />
                <p className="font-medium">Processing... Generating Images...</p>
                <p className='text-sm text-muted-foreground'>This may take a few moments.</p>
            </div>
        ) : file ? (
            <div className="flex flex-col items-center gap-4">
                <FileText className="w-12 h-12 text-primary" />
                <p className="font-medium">{file.name}</p>
                <div className="flex gap-2">
                    <Button onClick={handleUpload}>Upload and Process</Button>
                    <Button variant="ghost" size="icon" onClick={handleRemoveFile}>
                        <X className="w-4 h-4"/>
                    </Button>
                </div>
            </div>
        ) : (
          <>
            <div className={cn("p-3 bg-muted rounded-full transition-colors", isDragging ? 'bg-primary/20' : '')}>
              <Upload className={cn("w-8 h-8 text-muted-foreground transition-colors", isDragging ? 'text-primary' : '')} />
            </div>
            <p className="text-muted-foreground">
                {isDragging ? "Drop the file to upload" : "Drag & drop your CSV file here or click to browse"}
            </p>
            <Button variant="outline" onClick={onButtonClick}>
              Select File
            </Button>
          </>
        )}
      </CardContent>
    </Card>
  );
}
