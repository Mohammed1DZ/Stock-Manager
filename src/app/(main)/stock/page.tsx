
'use client';

import React, { useState, useMemo, useEffect } from 'react';
import { PageHeader } from '@/components/page-header';
import { Button } from '@/components/ui/button';
import { products as initialProducts } from '@/lib/data';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { MoreHorizontal, Search } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import Image from 'next/image';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { AddProductDialog } from './add-product-dialog';
import { Input } from '@/components/ui/input';
import { cn } from '@/lib/utils';

export default function StockPage() {
  const [products, setProducts] = useState(initialProducts);
  const [searchQuery, setSearchQuery] = useState('');
  const [expandedImage, setExpandedImage] = useState<string | null>(null);
  const [isViewerOpen, setIsViewerOpen] = useState(false);

  useEffect(() => {
    if (expandedImage) {
      setIsViewerOpen(true);
    } else {
      // Delay closing to allow for the animation
      const timer = setTimeout(() => setIsViewerOpen(false), 300);
      return () => clearTimeout(timer);
    }
  }, [expandedImage]);


  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
    }).format(price);
  };
  
  const filteredProducts = useMemo(() => {
    if (!searchQuery) return products;
    return products.filter(product =>
      product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.reference.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.brand.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [products, searchQuery]);


  return (
    <>
      <div className="flex flex-col h-full">
        <PageHeader
          title="Stock Management"
          description="View and manage your product inventory."
          actions={
            <AddProductDialog />
          }
        />
        <main className="flex-1 overflow-auto p-4 sm:p-6">
          <Card>
              <CardHeader>
                  <div className="relative">
                      <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                      <Input
                          type="search"
                          placeholder="Search products..."
                          className="pl-8 sm:w-[300px]"
                          value={searchQuery}
                          onChange={(e) => setSearchQuery(e.target.value)}
                      />
                  </div>
              </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className="w-[80px]">Image</TableHead>
                    <TableHead>Product Name</TableHead>
                    <TableHead>Reference</TableHead>
                    <TableHead>Brand</TableHead>
                    <TableHead>Stock</TableHead>
                    <TableHead>Purchase Price</TableHead>
                    <TableHead>Selling Price</TableHead>
                    <TableHead className="w-[50px]"></TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredProducts.map((product) => (
                    <TableRow key={product.id}>
                      <TableCell>
                        {product.image && (
                           <Image
                            src={product.image}
                            alt={product.name}
                            width={40}
                            height={40}
                            className="rounded-md object-cover cursor-pointer transition-transform hover:scale-110"
                            data-ai-hint="product image"
                            onClick={() => setExpandedImage(product.image as string)}
                          />
                        )}
                      </TableCell>
                      <TableCell className="font-medium">{product.name}</TableCell>
                      <TableCell className="font-mono text-xs">{product.reference}</TableCell>
                      <TableCell>{product.brand}</TableCell>
                      <TableCell>
                        <Badge
                          variant={
                            product.stock > 20
                              ? 'default'
                              : product.stock > 5
                              ? 'secondary'
                              : 'destructive'
                          }
                          className={product.stock > 20 ? 'bg-emerald-500' : ''}
                        >
                          {product.stock} units
                        </Badge>
                      </TableCell>
                      <TableCell>{formatPrice(product.purchasePrice)}</TableCell>
                      <TableCell>{formatPrice(product.price)}</TableCell>
                      <TableCell>
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="ghost" className="h-8 w-8 p-0">
                              <span className="sr-only">Open menu</span>
                              <MoreHorizontal className="h-4 w-4" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                            <DropdownMenuItem>Edit</DropdownMenuItem>
                            <DropdownMenuItem>View Details</DropdownMenuItem>
                            <DropdownMenuItem className="text-destructive">
                              Delete
                            </DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </main>
      </div>
      {isViewerOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 cursor-pointer transition-opacity duration-300"
          onClick={() => setExpandedImage(null)}
        >
          <div
            className={cn(
                "relative transition-all duration-300 ease-in-out",
                expandedImage ? "scale-100 opacity-100" : "scale-95 opacity-0"
            )}
            onClick={(e) => e.stopPropagation()} // Prevent closing when clicking the image itself
          >
            {expandedImage && (
                 <Image
                    src={expandedImage}
                    alt="Expanded product view"
                    width={600}
                    height={600}
                    className="rounded-lg object-contain max-w-[90vw] max-h-[90vh]"
                />
            )}
          </div>
        </div>
      )}
    </>
  );
}
