import { useEffect, useState, useRef } from "react";
import { useLocation } from "wouter";
import { Html5QrcodeScanner, Html5QrcodeScanType } from "html5-qrcode";
import { QrCode, ArrowLeft } from "lucide-react";
import { Link } from "wouter";

export default function Scanner() {
  const [, setLocation] = useLocation();
  const [error, setError] = useState<string>("");
  const scannerRef = useRef<Html5QrcodeScanner | null>(null);

  useEffect(() => {
    // Only initialize if not already running
    if (!scannerRef.current) {
      scannerRef.current = new Html5QrcodeScanner(
        "qr-reader",
        { 
          fps: 10, 
          qrbox: { width: 250, height: 250 },
          supportedScanTypes: [Html5QrcodeScanType.SCAN_TYPE_CAMERA],
          aspectRatio: 1.0,
        },
        false
      );

      const onScanSuccess = (decodedText: string) => {
        try {
          // If it's a JSON string from our new advanced QR
          if (decodedText.startsWith("{")) {
            const data = JSON.parse(decodedText);
            // If it's an ID encoded in the JSON
            if (data.id) {
              scannerRef.current?.clear();
              setLocation(`/product/${data.id}`);
              return;
            }
          }

          const url = new URL(decodedText);
          // Check if it's a product URL for our app
          if (url.pathname.startsWith("/product/")) {
            scannerRef.current?.clear();
            setLocation(url.pathname);
          } else {
            setError("Invalid QR Code. Please scan a store product code.");
          }
        } catch {
          // If it's just an ID and not a full URL
          if (!isNaN(Number(decodedText))) {
            scannerRef.current?.clear();
            setLocation(`/product/${decodedText}`);
          } else {
            setError("Unrecognized QR format.");
          }
        }
      };

      const onScanFailure = () => {
        // Suppress continuous failure logs to avoid console spam
      };

      scannerRef.current.render(onScanSuccess, onScanFailure);
    }

    return () => {
      if (scannerRef.current) {
        scannerRef.current.clear().catch(console.error);
        scannerRef.current = null;
      }
    };
  }, [setLocation]);

  return (
    <div className="min-h-screen bg-slate-950 pt-16 flex flex-col text-white">
      <div className="flex-1 max-w-md w-full mx-auto p-4 flex flex-col">
        <div className="flex items-center mb-8 mt-4">
          <Link href="/" className="p-2 bg-white/10 rounded-full hover:bg-white/20 transition-colors">
            <ArrowLeft className="w-6 h-6" />
          </Link>
          <h1 className="text-2xl font-bold ml-4 font-display">Scan Product</h1>
        </div>

        <div className="bg-white text-slate-900 rounded-3xl overflow-hidden shadow-2xl relative">
          {/* html5-qrcode injects its UI here */}
          <div id="qr-reader" className="w-full border-none"></div>
          
          <div className="absolute inset-0 pointer-events-none border-[12px] border-slate-950/20 mix-blend-overlay"></div>
        </div>

        {error && (
          <div className="mt-6 p-4 bg-red-500/20 border border-red-500/50 rounded-xl text-red-200 text-center text-sm">
            {error}
          </div>
        )}

        <div className="mt-auto pb-8 text-center text-slate-400 pt-8">
          <QrCode className="w-8 h-8 mx-auto mb-3 opacity-50" />
          <p>Point camera at a product QR code</p>
        </div>
      </div>
    </div>
  );
}
