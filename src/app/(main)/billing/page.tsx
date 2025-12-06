
import React from 'react';
import { PageHeader } from '@/components/page-header';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { FileText, Clock, CircleAlert, PlusCircle } from 'lucide-react';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { sales, customers } from '@/lib/data';
import Link from 'next/link';

const getCustomerName = (customerId: string) => {
    return customers.find((c) => c.id === customerId)?.name || 'Unknown';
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

// Add status to sales for demonstration
const invoices = sales.map((sale, index) => {
    const statuses = ['Paid', 'Due', 'Overdue'];
    const status = statuses[index % 3];
    const dueDate = new Date(sale.date);
    dueDate.setDate(dueDate.getDate() + 30); // Due in 30 days
    return { ...sale, status, dueDate };
});


export default function BillingPage() {
  const overdueInvoices = invoices.filter(inv => inv.status === 'Overdue');
  const outstandingInvoices = invoices.filter(inv => inv.status === 'Due');

  return (
    <div className="flex flex-col h-full">
      <PageHeader
        title="Client Billing"
        description="Manage customer invoices and track payments."
        actions={
            <Link href="/invoice/create" passHref>
                <Button>
                    <PlusCircle className="mr-2 h-4 w-4" />
                    Create Invoice
                </Button>
            </Link>
        }
      />
      <main className="flex-1 overflow-auto p-4 sm:p-6 grid gap-6 items-start">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            <Card>
                <CardHeader className="flex flex-row items-center justify-between pb-2">
                    <CardTitle className="text-sm font-medium">Total Outstanding</CardTitle>
                    <FileText className="w-5 h-5 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                    <div className="text-3xl font-bold font-headline">
                        {formatPrice(outstandingInvoices.reduce((acc, inv) => acc + inv.total, 0))}
                    </div>
                    <p className="text-xs text-muted-foreground">{outstandingInvoices.length} invoices due</p>
                </CardContent>
            </Card>
            <Card>
                <CardHeader className="flex flex-row items-center justify-between pb-2">
                    <CardTitle className="text-sm font-medium">Total Overdue</CardTitle>
                    <CircleAlert className="w-5 h-5 text-destructive" />
                </CardHeader>
                <CardContent>
                    <div className="text-3xl font-bold font-headline text-destructive">
                        {formatPrice(overdueInvoices.reduce((acc, inv) => acc + inv.total, 0))}
                    </div>
                    <p className="text-xs text-muted-foreground">{overdueInvoices.length} invoices overdue</p>
                </CardContent>
            </Card>
        </div>

        <Card className="md:col-span-3">
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
                <CardTitle>Recent Invoices</CardTitle>
                <CardDescription>A list of the most recent invoices.</CardDescription>
            </div>
            <Clock className="w-6 h-6 text-muted-foreground" />
          </CardHeader>
          <CardContent>
             <Table>
                <TableHeader>
                    <TableRow>
                        <TableHead>Invoice ID</TableHead>
                        <TableHead>Customer</TableHead>
                        <TableHead>Issue Date</TableHead>
                        <TableHead>Due Date</TableHead>
                        <TableHead>Amount</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead className="text-right">Action</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {invoices.slice(0, 5).map((invoice) => (
                        <TableRow key={invoice.id}>
                            <TableCell className="font-mono text-xs">{invoice.id.replace('sal', 'INV')}</TableCell>
                            <TableCell>{getCustomerName(invoice.customerId)}</TableCell>
                            <TableCell>{formatDate(invoice.date)}</TableCell>
                            <TableCell>{formatDate(invoice.dueDate)}</TableCell>
                            <TableCell>{formatPrice(invoice.total)}</TableCell>
                            <TableCell>
                                <Badge 
                                    variant={
                                        invoice.status === 'Paid' ? 'default' : 
                                        invoice.status === 'Overdue' ? 'destructive' : 'secondary'
                                    } 
                                    className={invoice.status === 'Paid' ? 'bg-emerald-500' : ''}
                                >
                                    {invoice.status}
                                </Badge>
                            </TableCell>
                            <TableCell className="text-right">
                                <Button variant="outline" size="sm">
                                    {invoice.status === 'Overdue' ? 'Send Reminder' : 'View Details'}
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
