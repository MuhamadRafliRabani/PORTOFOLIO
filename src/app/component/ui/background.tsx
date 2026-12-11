/*
 * Latar halaman: warna dasar tema + cahaya lembut di kanan bawah.
 * Warna cahaya diatur per tema lewat --glow-main dan --glow-soft (globals.css),
 * jadi semua tema (night, sky, spring) punya nuansa yang sama.
 */
const Background = () => {
  return (
    <div
      aria-hidden
      className="bg-(--bg-background) fixed inset-3 -z-50 overflow-hidden rounded-xl"
    >
      {/* cahaya utama: besar, di kanan bawah */}
      <div className="bg-(--glow-main) absolute -bottom-[35%] -right-[20%] h-[110%] w-[80%] rotate-[-25deg] rounded-full blur-[120px]" />
      {/* cahaya tambahan: lebih kecil & terang, memberi kedalaman */}
      <div className="bg-(--glow-soft) absolute bottom-[5%] right-[5%] h-[45%] w-[35%] rounded-full blur-[100px]" />
    </div>
  );
};

export default Background;
