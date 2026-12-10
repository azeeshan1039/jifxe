import nodemailer, { type Transporter } from "nodemailer";
import { formatPkr } from "@/lib/format";
import type { Order, PaymentMethod } from "@/lib/types";

const DEFAULT_FROM = "JIFXE Customer Care <customercare@jifxe.com>";
const DEFAULT_TO = "Amnafatima@live.com";

const paymentLabels: Record<PaymentMethod, string> = {
  online: "Online payment",
  cod: "Cash on delivery",
};

function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function formatOrderDate(iso: string) {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  return d.toLocaleString("en-GB", {
    timeZone: "Asia/Karachi",
    dateStyle: "long",
    timeStyle: "short",
  });
}

function renderOrderPlacedEmail(order: Order) {
  const date = formatOrderDate(order.createdAt);
  const payment = paymentLabels[order.paymentMethod] ?? order.paymentMethod;

  const itemRows = order.items
    .map(
      (item) => `
        <tr>
          <td style="padding:6px 0">${escapeHtml(item.name)}<br>
            <span style="color:#777;font-size:12px">${escapeHtml(item.color)} / ${escapeHtml(item.size)} × ${item.quantity}</span>
          </td>
          <td style="padding:6px 0;text-align:right">${formatPkr(item.price * item.quantity)}</td>
        </tr>`,
    )
    .join("");

  const address = [order.address, order.city, order.postalCode]
    .filter(Boolean)
    .map(escapeHtml)
    .join(", ");

  const html = `
  <div style="font-family:Arial,sans-serif;color:#111;max-width:560px">
    <h2 style="margin:0 0 16px">New order placed: ${escapeHtml(order.orderNumber)}</h2>
    <table style="width:100%;border-collapse:collapse;font-size:14px">
      <tr><td style="padding:4px 0;color:#777">Order number</td><td style="text-align:right">${escapeHtml(order.orderNumber)}</td></tr>
      <tr><td style="padding:4px 0;color:#777">Date</td><td style="text-align:right">${escapeHtml(date)}</td></tr>
      <tr><td style="padding:4px 0;color:#777">Payment method</td><td style="text-align:right">${escapeHtml(payment)}</td></tr>
      <tr><td style="padding:4px 0;color:#777">Subtotal</td><td style="text-align:right">${formatPkr(order.subtotal)}</td></tr>
      <tr><td style="padding:4px 0;color:#777">Shipping</td><td style="text-align:right">${order.shipping ? formatPkr(order.shipping) : "Free"}</td></tr>
      <tr><td style="padding:4px 0;font-weight:bold">Total</td><td style="text-align:right;font-weight:bold">${formatPkr(order.total)}</td></tr>
    </table>

    <h3 style="margin:24px 0 8px">Items</h3>
    <table style="width:100%;border-collapse:collapse;font-size:14px">${itemRows}</table>

    <h3 style="margin:24px 0 8px">Customer</h3>
    <p style="margin:0;font-size:14px;line-height:1.6">
      ${escapeHtml(order.fullName)}<br>
      ${escapeHtml(order.phone)}${order.email ? `<br>${escapeHtml(order.email)}` : ""}<br>
      ${address}
      ${order.instructions ? `<br><em>Note: ${escapeHtml(order.instructions)}</em>` : ""}
    </p>
  </div>`;

  const text = [
    `New order placed: ${order.orderNumber}`,
    "",
    `Order number: ${order.orderNumber}`,
    `Date: ${date}`,
    `Payment method: ${payment}`,
    `Subtotal: ${formatPkr(order.subtotal)}`,
    `Shipping: ${order.shipping ? formatPkr(order.shipping) : "Free"}`,
    `Total: ${formatPkr(order.total)}`,
    "",
    "Items:",
    ...order.items.map(
      (i) => `- ${i.name} (${i.color} / ${i.size}) x ${i.quantity}: ${formatPkr(i.price * i.quantity)}`,
    ),
    "",
    `Customer: ${order.fullName}, ${order.phone}${order.email ? `, ${order.email}` : ""}`,
    `Address: ${[order.address, order.city, order.postalCode].filter(Boolean).join(", ")}`,
    ...(order.instructions ? [`Note: ${order.instructions}`] : []),
  ].join("\n");

  return { subject: `New order ${order.orderNumber} — ${formatPkr(order.total)}`, html, text };
}

let transporter: Transporter | null = null;

function getTransporter() {
  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASSWORD;
  if (!user || !pass) return null;

  if (!transporter) {
    const port = Number(process.env.SMTP_PORT || 465);
    transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST || "smtp.hostinger.com",
      port,
      secure: port === 465,
      auth: { user, pass },
      connectionTimeout: 10_000,
      greetingTimeout: 10_000,
      socketTimeout: 15_000,
    });
  }
  return transporter;
}

export async function sendOrderPlacedEmail(order: Order) {
  const smtp = getTransporter();
  if (!smtp) {
    console.warn(`[email] SMTP_USER/SMTP_PASSWORD not set; skipping notification for ${order.orderNumber}`);
    return;
  }

  const { subject, html, text } = renderOrderPlacedEmail(order);
  await smtp.sendMail({
    from: process.env.ORDER_EMAIL_FROM || DEFAULT_FROM,
    to: (process.env.ORDER_EMAIL_TO || DEFAULT_TO).split(",").map((s) => s.trim()),
    subject,
    html,
    text,
  });
}
