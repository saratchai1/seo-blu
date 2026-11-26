import Link from "next/link";

export default function NotFoundPage() {
  return (
    <div className="mx-auto flex max-w-xl flex-col items-center justify-center px-4 py-24 text-center">
      <h1 className="text-4xl font-extrabold text-slate-900">404</h1>
      <p className="mt-3 text-base text-slate-600">
        ไม่พบหน้าที่คุณต้องการ / The requested page could not be found.
      </p>
      <div className="mt-6 flex gap-3">
        <Link
          href="/"
          className="rounded-xl bg-sky-700 px-5 py-2.5 text-sm font-semibold text-white hover:bg-sky-800"
        >
          กลับหน้าหลัก (TH)
        </Link>
        <Link
          href="/en"
          className="rounded-xl border border-slate-300 px-5 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-100"
        >
          Home (EN)
        </Link>
      </div>
    </div>
  );
}
