import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Copy, CheckCircle2 } from "lucide-react";
import { paymentConfig } from "@/constants/paymentConfig";
import { useState } from "react";

export default function PaymentPage() {
  const [copied, setCopied] = useState(false);

  const handleCopyUPI = async () => {
    try {
      await navigator.clipboard.writeText(paymentConfig.upiId);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error("Failed to copy UPI ID");
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4 bg-gradient-to-br from-sky-50 via-blue-50 to-cyan-50">
      <div className="w-full max-w-md">
        <Card className="border-sky-200 shadow-xl bg-white/95 backdrop-blur">
          <CardHeader className="text-center space-y-3 pb-4">
            <div className="flex justify-center">
              <Badge variant="secondary" className="bg-sky-100 text-sky-700 hover:bg-sky-100 text-base px-4 py-1.5 font-semibold">
                {paymentConfig.title}
              </Badge>
            </div>
            <CardTitle className="text-2xl font-bold text-sky-900">
              Complete Your Payment
            </CardTitle>
            <CardDescription className="text-sky-600">
              Scan the QR code below to pay securely
            </CardDescription>
          </CardHeader>

          <CardContent className="space-y-6">
            {/* QR Code Section */}
            <div className="flex justify-center">
              <div className="relative p-4 bg-white rounded-2xl shadow-lg border-2 border-sky-100">
                <img
                  src="/assets/image.png"
                  alt="Payment QR Code"
                  className="w-64 h-64 object-contain"
                />
                <div className="absolute inset-0 rounded-2xl ring-2 ring-sky-200 ring-offset-2 pointer-events-none" />
              </div>
            </div>

            <Separator className="bg-sky-100" />

            {/* UPI ID Section */}
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-sky-700">UPI ID</span>
                <button
                  onClick={handleCopyUPI}
                  className="flex items-center gap-1.5 text-xs font-medium text-sky-600 hover:text-sky-700 transition-colors px-2 py-1 rounded-md hover:bg-sky-50"
                  aria-label="Copy UPI ID"
                >
                  {copied ? (
                    <>
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      <span>Copied!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>
              <div className="bg-sky-50 border border-sky-200 rounded-lg p-3">
                <code className="text-sm font-mono text-sky-900 break-all">
                  {paymentConfig.upiId}
                </code>
              </div>
            </div>

            {/* Details Section */}
            <div className="bg-gradient-to-br from-sky-50 to-blue-50 border border-sky-200 rounded-lg p-4">
              <p className="text-sm text-sky-700 leading-relaxed">
                {paymentConfig.details}
              </p>
            </div>

            {/* Payment Methods */}
            <div className="flex items-center justify-center gap-3 pt-2">
              <div className="flex items-center gap-2 text-xs text-sky-600">
                <div className="w-2 h-2 rounded-full bg-sky-400" />
                <span className="font-medium">Secure Payment</span>
              </div>
              <Separator orientation="vertical" className="h-4 bg-sky-200" />
              <div className="flex items-center gap-2 text-xs text-sky-600">
                <div className="w-2 h-2 rounded-full bg-sky-400" />
                <span className="font-medium">UPI Enabled</span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Footer */}
        <div className="text-center mt-6 text-sm text-sky-600">
          <p>
            © 2026. Built with <span className="text-sky-500">♥</span> using{" "}
            <a
              href="https://caffeine.ai"
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-sky-700 hover:text-sky-800 underline underline-offset-2"
            >
              caffeine.ai
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}
