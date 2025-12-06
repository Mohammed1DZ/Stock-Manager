'use client';

import React, { useState, useMemo } from 'react';
import { PageHeader } from '@/components/page-header';
import { initialPurchases, initialSuppliers } from '@/lib/data';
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
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { AddPurchaseDialog } from './add-purchase-dialog';
import { Button } from '@/components/ui/button';
import type { Supplier, Purchase } from '@/lib/types';
import { Input } from '@/components/ui/input';

export default function PurchasesPage() {
  const [suppliers, setSuppliers] = React.useState<Supplier[]>(initialSuppliers);
  const [purchases, setPurchases] = React.useState<Purchase[]>(initialPurchases);
  const [searchQuery, setSearchQuery] = useState('');

  const getSupplierName = (supplierId: string) => {
    return suppliers.find((s) => s.id === supplierId)?.name || 'Unknown';
  };

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
    }).format(price);
  };
  
  const formatDate = (date: Date) => {
    return new Intl.DateTimeFormat('en-US').format(date);
  }
  
  const handleSupplierCreated = (newSupplier: Supplier) => {
    setSuppliers(prev => [...prev, newSupplier]);
  }

  const handlePurchaseAdded = (newPurchase: Purchase) => {
    setPurchases(prev => [newPurchase, ...prev]);
  }

  const filteredPurchases = useMemo(() => {
    if (!searchQuery) return purchases;
    return purchases.filter(purchase =>
      purchase.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      getSupplierName(purchase.supplierId).toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [purchases, searchQuery, suppliers]);


  return (
    <div className="flex flex-col h-full">
      <PageHeader
        title="Purchases"
        description="Track all your stock purchases."
        actions={
          <AddPurchaseDialog onSupplierCreated={handleSupplierCreated} onPurchaseAdded={handlePurchaseAdded} suppliers={suppliers} />
        }
      />
      <main className="flex-1 overflow-auto p-4 sm:p-6">
        <Card>
            <CardHeader>
                <div className="relative">
                    <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                    <Input
                        type="search"
                        placeholder="Search by ID or supplier..."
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
                  <TableHead>Purchase ID</TableHead>
                  <TableHead>Date</TableHead>
                  <TableHead>Supplier</TableHead>
                  <TableHead>Items</TableHead>
                  <TableHead className="text-right">Total Amount</TableHead>
                  <TableHead className="w-[50px]"></TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredPurchases.map((purchase) => (
                  <TableRow key={purchase.id}>
                    <TableCell className="font-mono text-xs">{purchase.id}</TableCell>
                    <TableCell>{formatDate(purchase.date)}</TableCell>
                    <TableCell className="font-medium">
                      {getSupplierName(purchase.supplierId)}
                    </TableCell>
                    <TableCell>{purchase.items.reduce((acc, item) => acc + item.quantity, 0)}</TableCell>
                    <TableCell className="text-right font-medium">
                      {formatPrice(purchase.total)}
                    </TableCell>
                    <TableCell>
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" className="h-8 w-8 p-0">
                            <span className="sr-only">Open menu</span>
                            <MoreHorizontal className="h-4 w-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem>View Details</DropdownMenuItem>
                          <DropdownMenuItem>Print Invoice</DropdownMenuItem>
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
  );
}
