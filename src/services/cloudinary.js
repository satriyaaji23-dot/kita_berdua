const CLOUD_NAME = import.meta.env.VITE_CLOUDINARY_CLOUD_NAME;
const UPLOAD_PRESET = import.meta.env.VITE_CLOUDINARY_UPLOAD_PRESET;

export const isCloudinaryConfigured = Boolean(CLOUD_NAME && UPLOAD_PRESET);

/**
 * Mengoptimalkan URL gambar Cloudinary agar cepat dimuat di HP & laptop
 */
export function optimizeCloudinaryUrl(url) {
  if (!url || !url.includes('res.cloudinary.com')) return url;
  if (url.includes('/upload/f_auto,q_auto')) return url;
  return url.replace('/upload/', '/upload/f_auto,q_auto,w_1000/');
}

/**
 * Mengonversi link share Google Drive (yang sudah diset "Siapa saja yang memiliki link")
 * menjadi URL thumbnail resolusi tinggi agar bisa tampil langsung di tag <img>.
 */
export function convertGoogleDriveLink(rawUrl) {
  if (!rawUrl) return '';
  const trimmed = rawUrl.trim();
  const patterns = [
    /drive\.google\.com\/file\/d\/([a-zA-Z0-9_-]+)/,
    /drive\.google\.com\/open\?id=([a-zA-Z0-9_-]+)/,
    /drive\.google\.com\/uc\?.*id=([a-zA-Z0-9_-]+)/,
    /lh3\.googleusercontent\.com\/d\/([a-zA-Z0-9_-]+)/,
  ];

  for (const regex of patterns) {
    const match = trimmed.match(regex);
    if (match && match[1]) {
      return `https://drive.google.com/thumbnail?id=${match[1]}&sz=w1200`;
    }
  }
  return trimmed;
}

/**
 * Upload file gambar ke Cloudinary (Unsigned Upload Preset)
 */
export async function uploadImageToCloudinary(file) {
  if (!isCloudinaryConfigured) {
    throw new Error(
      'Cloudinary belum dikonfigurasi. Isi VITE_CLOUDINARY_CLOUD_NAME dan VITE_CLOUDINARY_UPLOAD_PRESET di file .env.'
    );
  }

  const formData = new FormData();
  formData.append('file', file);
  formData.append('upload_preset', UPLOAD_PRESET);
  formData.append('folder', 'scrapbook_dinda');

  const response = await fetch(
    `https://api.cloudinary.com/v1_1/${CLOUD_NAME}/image/upload`,
    {
      method: 'POST',
      body: formData,
    }
  );

  if (!response.ok) {
    const errData = await response.json().catch(() => ({}));
    throw new Error(errData?.error?.message || 'Gagal mengunggah foto ke Cloudinary');
  }

  const data = await response.json();
  return optimizeCloudinaryUrl(data.secure_url);
}
