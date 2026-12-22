import { motion } from 'framer-motion';
import { CheckCircle2, Gift } from 'lucide-react';
import { fireLoveConfetti } from '../utils/confetti';

export default function VoucherSection({ vouchers, onClaimVoucher }) {
  return (
    <section id="vouchers" className="mx-auto max-w-5xl px-4 py-12">
      <div className="text-center">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-sage/70 px-4 py-1 text-xs font-bold uppercase tracking-wider text-cocoa">
          <Gift className="h-3.5 w-3.5" />
          Hadiah Spesial
        </span>
        <h2 className="mt-2 font-hand text-3xl font-bold text-cocoa sm:text-5xl">
          Voucher Kencan Khusus Dinda 🎟️
        </h2>
        <p className="mx-auto mt-2 max-w-lg text-sm text-cocoaLight">
          Klik tombol klaim kalau mau pakai vouchernya, nanti langsung tercatat otomatis dan kamu tinggal tagih ke aku!
        </p>
      </div>

      <div className="mt-9 grid gap-5 sm:grid-cols-2">
        {vouchers.map((voucher, idx) => (
          <motion.div
            key={voucher.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: idx * 0.08 }}
            whileHover={!voucher.isClaimed ? { y: -4 } : {}}
            className={`relative overflow-hidden rounded-2xl border-2 border-dashed p-5 shadow-note ${
              voucher.color || 'bg-blush/35 border-roseSoft'
            }`}
          >
            {/* Lekukan kupon kiri-kanan */}
            <div className="pointer-events-none absolute -left-3 top-1/2 h-6 w-6 -translate-y-1/2 rounded-full bg-cream" />
            <div className="pointer-events-none absolute -right-3 top-1/2 h-6 w-6 -translate-y-1/2 rounded-full bg-cream" />

            <div className="flex items-start gap-3 px-2 sm:gap-4 sm:px-2.5">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white/90 text-2xl shadow-sm sm:h-14 sm:w-14 sm:text-3xl">
                {voucher.emoji || '🎁'}
              </div>
              <div className="min-w-0 flex-1">
                <h3 className="break-words font-hand text-xl font-bold leading-snug text-cocoa sm:text-2xl">
                  {voucher.title}
                </h3>
                <p className="mt-1 whitespace-pre-wrap break-words text-xs leading-relaxed text-cocoaLight sm:text-sm">
                  {voucher.description}
                </p>

                <div className="mt-4">
                  {voucher.isClaimed ? (
                    <motion.div
                      initial={{ scale: 1.4, rotate: -10, opacity: 0 }}
                      animate={{ scale: 1, rotate: -2, opacity: 1 }}
                      className="inline-flex max-w-full flex-wrap items-center gap-1.5 rounded-full bg-emerald-600 px-3.5 py-1.5 text-[11px] font-bold text-white shadow sm:text-xs"
                    >
                      <CheckCircle2 className="h-4 w-4 shrink-0" />
                      Sudah Diklaim! Tinggal Tagih 🥰
                    </motion.div>
                  ) : (
                    <motion.button
                      whileTap={{ scale: 0.94 }}
                      onClick={() => {
                        fireLoveConfetti();
                        onClaimVoucher(voucher.id);
                      }}
                      className="rounded-full bg-cocoa px-4 py-2 text-xs font-bold text-cream shadow transition hover:bg-rose-500"
                    >
                      Klaim Voucher Sekarang ✨
                    </motion.button>
                  )}
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
