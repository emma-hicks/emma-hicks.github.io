export function Hero() {
  return (
    <section id="about" className="pt-10 pb-12 sm:pt-14 sm:pb-16">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="sr-only">Emma Hicks — Data &amp; Systems Administrator</h1>

        {/* Clean, text-led executive summary */}
        <div className="max-w-3xl">
          <p className="text-xl sm:text-2xl leading-[1.6] text-[#0F172A] font-medium tracking-tight text-balance">
            Data &amp; Systems Administrator with 20 years’ experience delivering accurate data management across the
            charity, education and engineering sectors. Proven track record in optimising MIS, CRM, Financial
            Management Systems (FMS), and Excel, backed by recent professional development in SQL, Python, and AI.
          </p>
        </div>

        {/* Full-Width 4-Column Credential Summary Row */}
        <div className="mt-10 sm:mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border border-[#E2E8F0] rounded-xl bg-white divide-y sm:divide-y-0 sm:divide-x divide-[#E2E8F0]">
          <div className="p-5 sm:p-6">
            <p className="text-2xl font-bold text-[#0F172A] tabular-nums tracking-tight">20 Years</p>
            <p className="mt-1 text-xs sm:text-sm text-slate-600">
              Multi-sector data &amp; systems delivery
            </p>
          </div>
          <div className="p-5 sm:p-6">
            <p className="text-2xl font-bold text-[#0F172A] tabular-nums tracking-tight">5 Verified Skills</p>
            <p className="mt-1 text-xs sm:text-sm text-slate-600">
              SQL, MySQL, PostgreSQL, Python &amp; Pandas
            </p>
          </div>
          <div className="p-5 sm:p-6 lg:border-t-0 sm:border-t border-[#E2E8F0]">
            <p className="text-2xl font-bold text-[#0F172A] tabular-nums tracking-tight">
              9 Certificates
            </p>
            <p className="mt-1 text-xs sm:text-sm text-slate-600">
              Google Cloud, AWS &amp; ACCA credentials
            </p>
          </div>
          <div className="p-5 sm:p-6 lg:border-t-0 sm:border-t border-[#E2E8F0]">
            <p className="text-2xl font-bold text-[#0F172A] tracking-tight">MBCS · DAMA UK</p>
            <p className="mt-1 text-xs sm:text-sm text-slate-600">
              BCS – The Chartered Institute for IT &amp; DAMA UK
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
