"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function VatWorkspacePage() {
  return (
    <section className="mx-auto max-w-[1200px] w-full pt-5 space-y-6">
      <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-2xl md:text-3xl font-semibold text-brand-body">VAT & Tax</h1>
          <p className="text-sm text-muted-foreground">
            VAT overview, periods, missing items, submission status, and payment info.
          </p>
        </div>
        <div className="flex gap-2">
          <Link href="/dashboard/document-organizer/document-upload">
            <Button className="rounded-lg text-xs px-4 shadow-sm hover:shadow-md transition-shadow">Upload documents</Button>
          </Link>
          <Link href="/dashboard/todo-list">
            <Button variant="outline" className="rounded-lg text-xs px-4 shadow-sm hover:shadow-md transition-shadow">
              View requests
            </Button>
          </Link>
        </div>
      </div>

      <div className="grid gap-5 md:grid-cols-[1.3fr,1fr]">
        <div className="space-y-5">
          <div className="bg-card border border-border rounded-card shadow-md p-6 space-y-3">
            <h3 className="text-base font-semibold text-brand-body">VAT registrations</h3>
            <p className="text-sm text-muted-foreground">Registration #: — | Status: —</p>
          </div>

          <div className="bg-card border border-border rounded-card shadow-md p-6 space-y-4">
            <h3 className="text-base font-semibold text-brand-body">VAT periods</h3>
            <div className="grid grid-cols-2 gap-3 text-sm">
              {["Q1 2025", "Q2 2025", "Q3 2025", "Q4 2025"].map((p) => (
                <div
                  key={p}
                  className="rounded-lg border border-border bg-muted/30 px-4 py-3 flex items-center justify-between shadow-sm"
                >
                  <div>
                    <div className="font-semibold text-brand-body">{p}</div>
                    <div className="text-xs text-muted-foreground mt-0.5">Status: —</div>
                  </div>
                  <Link href={`/dashboard/services/vat/period/${encodeURIComponent(p.replace(' ', '-').toLowerCase())}`}>
                    <Button variant="ghost" size="sm" className="text-xs rounded-lg shadow-sm hover:shadow-md transition-shadow">
                      View
                    </Button>
                  </Link>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-card border border-border rounded-card shadow-md p-6 space-y-3">
            <h3 className="text-base font-semibold text-brand-body">Missing items</h3>
            <ul className="space-y-2 text-sm">
              {["Sales invoices for current period", "Purchase invoices", "Payment proofs"].map((item) => (
                <li
                  key={item}
                  className="flex items-center justify-between rounded-lg border border-border bg-muted/30 px-4 py-3 shadow-sm"
                >
                  <span className="text-brand-body font-medium">{item}</span>
                  <Link href="/dashboard/document-organizer/document-upload">
                    <Button size="sm" variant="ghost" className="text-xs rounded-lg shadow-sm hover:shadow-md transition-shadow">Upload</Button>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="space-y-5">
          <div className="bg-card border border-border rounded-card shadow-md p-6 space-y-3">
            <h3 className="text-base font-semibold text-brand-body">Submission status</h3>
            <p className="text-sm text-muted-foreground">Status: — | Submission date: —</p>
            <p className="text-sm text-muted-foreground">Payment: — | Deadline: —</p>
          </div>

          <div className="bg-card border border-border rounded-card shadow-md p-6 space-y-3">
            <h3 className="text-base font-semibold text-brand-body">VAT history</h3>
            <p className="text-sm text-muted-foreground">Previous submissions and payments will appear here.</p>
          </div>
        </div>
      </div>
    </section>
  );
}


