"use client";

import { useState } from "react";
import { formatPrice } from "@/lib/utils";

interface RemitaPayButtonProps {
  amount: number; // in kobo
  email: string;
  name: string;
  onSuccess: (transactionId: string) => void;
  onError?: (error: string) => void;
  disabled?: boolean;
}

declare global {
  interface Window {
    RmPaymentEngine?: {
      init: (config: object) => { showPaymentWidget: () => void };
    };
  }
}

export default function RemitaPayButton({
  amount,
  email,
  name,
  onSuccess,
  onError,
  disabled,
}: RemitaPayButtonProps) {
  const [loading, setLoading] = useState(false);

  function loadRemitaScript(): Promise<void> {
    return new Promise((resolve) => {
      if (window.RmPaymentEngine) { resolve(); return; }
      const script = document.createElement("script");
      // Use demo script for test, live script for production
      const isDemo = process.env.NEXT_PUBLIC_REMITA_ENV !== "live";
      script.src = isDemo
        ? "https://remitademo.net/payment/v1/remita-pay-inline.bundle.js"
        : "https://login.remita.net/payment/v1/remita-pay-inline.bundle.js";
      script.onload = () => resolve();
      document.head.appendChild(script);
    });
  }

  async function handlePay() {
    setLoading(true);
    try {
      await loadRemitaScript();

      // Generate RRR (Remita Retrieval Reference) from your backend
      // For now we generate a reference directly (inline payment mode)
      const orderId = `KA-${Date.now()}`;
      const amountNaira = amount / 100; // convert kobo to Naira

      const handler = window.RmPaymentEngine!.init({
        key: process.env.NEXT_PUBLIC_REMITA_PUBLIC_KEY ?? "demo-public-key",
        processRrr: false,
        transactionId: orderId,
        amount: amountNaira,
        channel: "Card,Internet Banking,USSD",
        currency: "NGN",
        email: email,
        firstName: name.split(" ")[0] ?? name,
        lastName: name.split(" ").slice(1).join(" ") || ".",
        narration: `keeksarena order payment`,
        onSuccess: (response: { transactionId: string }) => {
          setLoading(false);
          onSuccess(response.transactionId ?? orderId);
        },
        onError: (response: { message?: string }) => {
          setLoading(false);
          onError?.(response.message ?? "Payment failed");
        },
        onClose: () => {
          setLoading(false);
        },
      });

      handler.showPaymentWidget();
    } catch (err) {
      setLoading(false);
      onError?.("Could not load payment widget. Please try again.");
      console.error(err);
    }
  }

  return (
    <button
      onClick={handlePay}
      disabled={disabled || loading}
      className="btn-orange w-full flex items-center justify-center gap-3 py-5 text-base"
    >
      {loading ? (
        <>
          <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
          Opening Remita…
        </>
      ) : (
        <>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" className="shrink-0">
            <rect width="24" height="24" rx="4" fill="white" fillOpacity="0.2" />
            <text x="4" y="17" fontSize="11" fontWeight="bold" fill="white" fontFamily="monospace">₦</text>
          </svg>
          Pay {formatPrice(amount)} via Remita
        </>
      )}
    </button>
  );
}
