import React from "react";

export default function AuthCard({ title, subtitle = "", children, footer = null, steps = null }) {
  return (
    <div className="max-w-md mx-auto px-4 py-12 md:py-16">
      {steps}
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold">{title}</h1>
        {subtitle && <p className="text-muted-foreground mt-2">{subtitle}</p>}
      </div>
      <div className="rounded-3xl bg-card border border-border p-6 md:p-8 shadow-sm space-y-4">{children}</div>
      {footer && <p className="text-center text-sm text-muted-foreground mt-6">{footer}</p>}
    </div>
  );
}

