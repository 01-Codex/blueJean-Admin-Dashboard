import { getInvoices } from "@/actions/invoiceActions";
import Invoices from "@/screens/invoices";

export default async function InvoicesManagement() {
    const invoices = await getInvoices();

    return(
        <div>
            <Invoices invoices={invoices} />
        </div>
    )
}