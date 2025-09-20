"use server";

import { db } from "@/lib/db";
import { redirect } from "next/navigation";
import fs from "node:fs";
import path from "node:path";
import PDFDocument from "pdfkit/js/pdfkit.standalone.js";
import { revalidatePath } from "next/cache";
import { jwtTokenVerification } from "./authActions";

const toCents = (n) => Math.round(Number(n) * 100);
const fromCents = (c) => Number(c) / 100;

const VAT_RATE = 0.20;

export async function createInvoice(formData) {
  await jwtTokenVerification();

  const customerAddress = String(formData.get("customerAddress") || "");
  const deliveryAddress = String(formData.get("deliveryAddress") || "");
  const dueDate = String(formData.get("dueDate") || "");
  const deliveryDate = String(formData.get("deliveryDate") || "");

  const items = [];
  for (const [key, val] of formData.entries()) {
    if (!key.startsWith("qty_")) continue;
    const idx = key.split("_")[1];
    const qty = parseInt(String(val), 10);
    if (!qty || qty <= 0) continue;
    const pid = formData.get(`productId_${idx}`);
    if (!pid) continue;
    items.push({ productId: Number(pid), quantity: qty });
  }

  if (items.length === 0) {
    return redirect(`/invoices/add?errorMessage=${encodeURIComponent("No product selected")}`);
  }

  const productIds = items.map(i => i.productId);
  const products = await db.product.findMany({
    where: { id: { in: productIds } },
    select: { id: true, sellPrice: true },
  });
  const byId = new Map(products.map(p => [p.id, p]));

  let subtotalCents = 0;
  for (const it of items) {
    const p = byId.get(it.productId);
    const unit = p?.sellPrice ?? 0;
    subtotalCents += toCents(unit) * it.quantity;
  }
  const vatCents = Math.round(subtotalCents * VAT_RATE);
  const totalCents = subtotalCents + vatCents;

  const tmpName = `__TMP__${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
  const invoice = await db.invoice.create({
    data: {
      name: tmpName,
      customerAddress,
      deliveryAddress,
      dueDate: new Date(dueDate),
      deliveryDate: new Date(deliveryDate),
      untaxedAmount: fromCents(subtotalCents),
      totalPrice: fromCents(totalCents),
      status: false,
      items: {
        create: items.map(i => ({ productId: i.productId, quantity: i.quantity })),
      },
    },
  });

  const ymd = new Date().toISOString().slice(0, 10).replace(/-/g, "");
  const finalName = `INV-${ymd}-${invoice.id}`;

  const invoiceFull = await db.invoice.findUnique({
    where: { id: invoice.id },
    include: { items: { include: { product: true } } },
  });

  const publicDir = path.join(process.cwd(), "public");
  const invoiceDir = path.join(publicDir, "invoices");
  if (!fs.existsSync(invoiceDir)) fs.mkdirSync(invoiceDir, { recursive: true });

  const fileName = `${finalName}.pdf`;
  const fileDiskPath = path.join(invoiceDir, fileName);
  const filePublicPath = `/invoices/${fileName}`;

  await generateInvoicePdf(fileDiskPath, finalName, invoiceFull);

  await db.invoice.update({
    where: { id: invoice.id },
    data: { name: finalName, pdfPath: filePublicPath },
  });

  redirect("/invoices?successMessage=Invoice created");
}

async function generateInvoicePdf(filePath, finalName, invoice) {
  const doc = new PDFDocument({ size: "A4", margin: 50 });

  const writeStream = fs.createWriteStream(filePath);
  const finished = new Promise((resolve, reject) => {
    writeStream.on("finish", resolve);
    writeStream.on("error", reject);
  });
  doc.pipe(writeStream);

  const safeDate = new Date(
    invoice.invoiceDate ?? Date.now()
  ).toLocaleDateString();

  doc.font("Helvetica-Bold").fontSize(20)
     .text("INVOICE", { align: "right" })
     .moveDown(0.5);

  doc.font("Helvetica").fontSize(10)
     .text(`Invoice #: ${finalName || ""}`, { align: "right" })
     .text(`Date: ${safeDate}`, { align: "right" })
     .moveDown(1.5);

  doc.font("Helvetica").fontSize(12)
     .text("Bill To:", { underline: true }).moveDown(0.2)
     .text(invoice.customerAddress || "").moveDown(0.8);

  doc.font("Helvetica").fontSize(12)
     .text("Ship To:", { underline: true }).moveDown(0.2)
     .text(invoice.deliveryAddress || "").moveDown(1.2);

  doc.font("Helvetica").fontSize(10)
     .text(`Due date: ${new Date(invoice.dueDate).toLocaleDateString()}`)
     .text(`Delivery date: ${new Date(invoice.deliveryDate).toLocaleDateString()}`)
     .moveDown(1);

  const tableTop = doc.y + 10;
  const colX = { name: 50, qty: 360, unit: 420, total: 500 };

  doc.font("Helvetica-Bold").fontSize(11);
  doc.text("Product", colX.name, tableTop);
  doc.text("Qty",     colX.qty,  tableTop);
  doc.text("Unit",    colX.unit, tableTop);
  doc.text("Total",   colX.total,tableTop);

  doc.moveTo(50, tableTop + 15).lineTo(560, tableTop + 15).stroke();

  let y = tableTop + 25;
  for (const it of invoice.items) {
    const prodName  = it.product?.name ?? `#${it.productId}`;
    const qty       = it.quantity ?? 0;
    const unit      = typeof it.product?.sellPrice === "number" ? it.product.sellPrice : 0;
    const lineTotal = unit * qty;

    doc.font("Helvetica").fontSize(10)
       .text(prodName, colX.name, y, { width: colX.qty - colX.name - 10 })
       .text(String(qty), colX.qty, y)
       .text(unit.toFixed(2), colX.unit, y, { width: 60, align: "right" })
       .text(lineTotal.toFixed(2), colX.total, y, { width: 60, align: "right" });

    y += 18;
    if (y > 760) { doc.addPage(); y = 60; }
  }

  doc.moveDown(2);
  doc.font("Helvetica").fontSize(12)
     .text(`Subtotal (untaxed): ${Number(invoice.untaxedAmount || 0).toFixed(2)}`, { align: "right" })
     .text(`Total: ${Number(invoice.totalPrice || 0).toFixed(2)}`, { align: "right" })
     .moveDown(2);

  doc.font("Helvetica").fontSize(9).fillColor("#666")
     .text("Generated by Store Admin", { align: "center" });
  doc.fillColor("black");

  doc.end();
  await finished;
}

export const getInvoices = async ()=> {
  await jwtTokenVerification();

  return await db.invoice.findMany();
}

export async function setInvoiceStatus(invoiceId, nextStatus) {
  await jwtTokenVerification();

    const updated = await db.invoice.update({
      where: { id: invoiceId },
      data: { status: nextStatus },
    });

    revalidatePath("/invoices", "pages");
}