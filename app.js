// Wrapper agar Passenger (CommonJS) bisa memanggil Next.js standalone (ESM)
import("./.next/standalone/server.js").catch((err) => {
  console.error("Gagal menjalankan server Next.js:", err);
});
