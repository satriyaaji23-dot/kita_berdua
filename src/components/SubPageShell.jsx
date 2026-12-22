import { ArrowLeft, BookOpen } from 'lucide-react';

const ROOM_LINKS = [
  { id: 'gallery', label: 'Album Polaroid' },
  { id: 'reasons', label: 'Toples Alasan' },
  { id: 'letter', label: 'Surat' },
  { id: 'vouchers', label: 'Voucher' },
  { id: 'notes', label: 'Notes' },
];

export default function SubPageShell({
  activeRoom,
  onBackToDesk,
  onNavigateRoom,
  children,
}) {
  const isGallery = activeRoom === 'gallery';

  return (
    <div className="relative z-10 min-h-screen pb-8">
      {/* Sticky Top Bar */}
      <header className="sticky top-2.5 z-30 mx-auto max-w-5xl px-3 sm:top-3 sm:px-4">
        <nav className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-blush/70 bg-white/90 px-3 py-2 shadow-note backdrop-blur-md sm:rounded-full sm:px-4 sm:py-2.5">
          <button
            type="button"
            onClick={onBackToDesk}
            className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-cocoa px-3.5 py-1.5 text-xs font-bold text-cream shadow-sm transition hover:bg-rose-500"
          >
            {isGallery ? (
              <BookOpen className="h-3.5 w-3.5" />
            ) : (
              <ArrowLeft className="h-3.5 w-3.5" />
            )}
            <span>{isGallery ? 'Tutup Buku Album' : 'Kembali ke Meja'}</span>
          </button>

          <div className="flex min-w-0 flex-wrap items-center gap-1.5 sm:gap-2">
            {ROOM_LINKS.map((room) => {
              const isActive = activeRoom === room.id;
              return (
                <button
                  key={room.id}
                  type="button"
                  onClick={() => onNavigateRoom(room.id)}
                  className={`whitespace-nowrap rounded-full px-3 py-1 text-[11px] font-bold transition sm:text-xs ${
                    isActive
                      ? 'bg-rose-400 text-white shadow-sm'
                      : 'bg-cream text-cocoaLight hover:bg-blush/35 hover:text-cocoa'
                  }`}
                >
                  {room.label}
                </button>
              );
            })}
          </div>
        </nav>
      </header>

      {/* Isi Halaman */}
      <div className="pt-2">{children}</div>
    </div>
  );
}
