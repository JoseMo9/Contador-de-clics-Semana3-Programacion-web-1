import React, { useEffect, useState } from "react";
export default function App() {
  const MIN = 0;
  const MAX = 999_999;
  const [count, setCount] = useState(0);
  const [alert, setAlert] = useState(null);
  useEffect(() => {
    if (!alert) return;
    if (alert.variant === "success" || alert.variant === "info") {
      const t = setTimeout(() => setAlert(null), 1600);
      return () => clearTimeout(t);
    }
  }, [alert]);
  const showAlert = (variant, title, message) => setAlert({ variant, title, message });
  const handleInc = () => {
    if (count >= MAX) { showAlert("error","Límite alcanzado",`El contador no puede superar ${formatNum(MAX)}.`); return; }
    setCount((c) => c + 1);
  };
  const handleDec = () => {
    if (count <= MIN) { showAlert("warning","No puede ser negativo",`El contador no puede ser menor que ${formatNum(MIN)}.`); return; }
    setCount((c) => c - 1);
  };
  const handleReset = () => { setCount(0); showAlert("success","Reiniciado","El contador volvió a 0."); };
  useEffect(() => {
    const onKey = (e) => { if (e.key === "+" || e.key === "=") handleInc(); if (e.key === "-") handleDec(); if (e.key.toLowerCase() === "r") handleReset(); };
    window.addEventListener("keydown", onKey); return () => window.removeEventListener("keydown", onKey);
  }, [count]);
  return (
    <div className="min-h-screen w-full bg-neutral-50 flex items-center justify-center p-6">
      <div className="w-full max-w-md">
        <div className="bg-white rounded-2xl border border-neutral-100 shadow-xl p-6 md:p-8">
          <h1 className="text-2xl md:text-3xl font-semibold text-neutral-900">Contador de Eventos</h1>
          <p className="text-neutral-600 mt-2">Suma, resta o reinicia para registrar ocurrencias rápidamente.</p>
          {alert && (
            <Alert variant={alert.variant} className="mt-4">
              <AlertIcon type={alert.variant} />
              <div className="ml-2">
                <p className="font-medium">{alert.title}</p>
                <p className="text-sm opacity-90">{alert.message}</p>
              </div>
              <button onClick={() => setAlert(null)} className="ml-auto -mr-1 rounded-lg px-2 py-1 text-sm opacity-70 hover:opacity-100 focus:outline-none focus:ring-2 focus:ring-neutral-300" aria-label="Cerrar alerta">×</button>
            </Alert>
          )}
          <div className="mt-6 rounded-2xl bg-neutral-900 text-white p-6 text-center">
            <p className="text-neutral-300 text-sm">Conteo actual</p>
            <p className="mt-1 text-5xl md:text-6xl font-semibold tabular-nums tracking-tight">{formatNum(count)}</p>
          </div>
          <div className="mt-6 grid grid-cols-3 gap-3">
            <button type="button" onClick={handleDec} className="rounded-xl border border-neutral-200 bg-white py-3 text-lg font-semibold shadow hover:bg-neutral-50 focus:outline-none focus:ring-4 focus:ring-neutral-200/70">–</button>
            <button type="button" onClick={handleReset} className="rounded-xl bg-neutral-900 text-white py-3 text-sm font-medium shadow hover:bg-neutral-800 focus:outline-none focus:ring-4 focus:ring-neutral-200/70">Reiniciar</button>
            <button type="button" onClick={handleInc} className="rounded-xl border border-neutral-200 bg-white py-3 text-lg font-semibold shadow hover:bg-neutral-50 focus:outline-none focus:ring-4 focus:ring-neutral-200/70">+</button>
          </div>
          <p className="text-xs text-neutral-500 mt-6">Validaciones activas: mínimo {formatNum(MIN)} y máximo {formatNum(MAX)}. Atajos: <kbd className='px-1.5 py-0.5 rounded bg-neutral-100 border ml-1'>+</kbd>, <kbd className='px-1.5 py-0.5 rounded bg-neutral-100 border ml-1'>-</kbd>, <kbd className='px-1.5 py-0.5 rounded bg-neutral-100 border ml-1'>R</kbd>.</p>
        </div>
      </div>
    </div>
  );
}
function formatNum(n) { return new Intl.NumberFormat("es-HN").format(n); }
function Alert({ children, variant = "info", className = "" }) {
  const styles = { info: "bg-blue-50/80 text-blue-900 border-blue-200", success: "bg-green-50/80 text-green-900 border-green-200", warning: "bg-amber-50/80 text-amber-900 border-amber-200", error: "bg-red-50/80 text-red-900 border-red-200" }[variant];
  return (<div role={variant === "error" ? "alert" : "status"} className={`flex items-start rounded-xl border px-4 py-3 ${styles} ${className}`}>{children}</div>);
}
function AlertIcon({ type = "info", className = "w-5 h-5 mt-0.5" }) {
  if (type === "success") { return (<svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" /><path d="m22 4-10 10-3-3" /></svg>); }
  if (type === "warning") { return (<svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M10.29 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" /><line x1="12" y1="9" x2="12" y2="13" /><line x1="12" y1="17" x2="12.01" y2="17" /></svg>); }
  if (type === "error") { return (<svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10" /><line x1="12" y1="8" x2="12" y2="12" /><line x1="12" y1="16" x2="12.01" y2="16" /></svg>); }
  return (<svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10" /><line x1="12" y1="8" x2="12" y2="12" /><line x1="12" y1="16" x2="12.01" y2="16" /></svg>);
}
