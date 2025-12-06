import React from 'react';
import { PageHeader } from '@/components/page-header';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { CreditCard, History, Download } from 'lucide-react';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';

const invoices = [
    { id: 'INV-2024-003', date: '2024-07-15', amount: '$149.00', status: 'Paid' },
    { id: 'INV-2024-002', date: '2024-06-15', amount: '$149.00', status: 'Paid' },
    { id: 'INV-2024-001', date: '2024-05-15', amount: '$149.00', status: 'Paid' },
]

export default function BillingPage() {
  return (
    <div className="flex flex-col h-full">
      <PageHeader
        title="Billing"
        description="Manage your subscription, payment methods, and view your billing history."
      />
      <main className="flex-1 overflow-auto p-4 sm:p-6 grid md:grid-cols-2 lg:grid-cols-3 gap-6 items-start">
        <Card className="lg:col-span-1">
          <CardHeader>
            <CardTitle>Current Plan</CardTitle>
            <CardDescription>You are currently on the Pro plan.</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              <h3 className="text-3xl font-bold font-headline">$149<span className="text-lg font-normal text-muted-foreground">/month</span></h3>
              <p className="text-sm text-muted-foreground">
                Includes unlimited products, advanced reporting, and priority support. Your plan renews on August 15, 2024.
              </p>
            </div>
          </CardContent>
          <CardFooter>
            <Button className="w-full">Upgrade Plan</Button>
          </CardFooter>
        </Card>

        <Card className="lg:col-span-1">
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle>Payment Method</CardTitle>
            <CreditCard className="w-6 h-6 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-4">
                <CreditCard className='w-10 h-10' />
                <div>
                    <p className="font-medium">Visa ending in 1234</p>
                    <p className="text-sm text-muted-foreground">Expires 12/2028</p>
                </div>
            </div>
          </CardContent>
          <CardFooter>
            <Button variant="outline" className="w-full">Update Payment Method</Button>
          </CardFooter>
        </Card>

        <Card className="md:col-span-2 lg:col-span-1">
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle>Billing History</CardTitle>
            <History className="w-6 h-6 text-muted-foreground" />
          </CardHeader>
          <CardContent>
             <Table>
                <TableHeader>
                    <TableRow>
                        <TableHead>Invoice</TableHead>
                        <TableHead>Date</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead className="text-right">Action</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {invoices.map((invoice) => (
                        <TableRow key={invoice.id}>
                            <TableCell className="font-mono text-xs">{invoice.id}</TableCell>
                            <TableCell>{invoice.date}</TableCell>
                            <TableCell><Badge variant={invoice.status === 'Paid' ? 'default' : 'secondary'} className={invoice.status === 'Paid' ? 'bg-emerald-500' : ''}>{invoice.status}</Badge></TableCell>
                            <TableCell className="text-right">
                                <Button variant="ghost" size="icon">
                                    <Download className="w-4 h-4" />
                                </Button>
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
