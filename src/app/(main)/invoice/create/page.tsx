
import { PageHeader } from '@/components/page-header';
import { CreateInvoiceForm } from './create-invoice-form';

export default function CreateInvoicePage() {
  return (
    <div className="flex flex-col h-full">
      <PageHeader
        title="Create New Invoice"
        description="Fill in the details below to generate a new client invoice."
      />
      <main className="flex-1 overflow-auto p-4 sm:p-6">
        <CreateInvoiceForm />
      </main>
    </div>
  );
}
