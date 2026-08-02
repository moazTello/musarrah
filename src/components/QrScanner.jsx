import { useEffect, useRef } from "react";
import { Html5Qrcode } from "html5-qrcode";

export default function QrScanner({ onScan, onError }) {
  const scannerRef = useRef(null);
  const containerId = "qr-reader";
  const isRunningRef = useRef(false);

  useEffect(() => {
    const html5Qrcode = new Html5Qrcode(containerId);
    scannerRef.current = html5Qrcode;
    html5Qrcode
      .start(
        { facingMode: "environment" },
        {
          fps: 10,
          qrbox: (viewfinderWidth, viewfinderHeight) => {
            const minEdge = Math.min(viewfinderWidth, viewfinderHeight);
            const size = Math.floor(minEdge * 0.7);
            return { width: size, height: size };
          },
          aspectRatio: 1.0,
        },
        (decodedText) => {
          onScan(decodedText);
        },
        () => {
        },
      )
      .then(() => {
        isRunningRef.current = true;
      })
      .catch((err) => {
        if (onError) {
          onError(
            "تعذّر تشغيل الكاميرا — تأكد من الإذن أو استخدم الإدخال اليدوي",
          );
        }
        console.error("Camera start error:", err);
      });

    return () => {
      if (scannerRef.current && isRunningRef.current) {
        scannerRef.current
          .stop()
          .then(() => scannerRef.current.clear())
          .catch(() => {});
      }
    };
  }, []);

  return (
    <div>
      <div
        id={containerId}
        className="rounded-lg overflow-hidden border border-golden-wheat-200"
      />
      <p className="text-charcoal-400 text-xs mt-3 text-center">
        وجّه الكاميرا نحو رمز التحقق
      </p>
    </div>
  );
}
