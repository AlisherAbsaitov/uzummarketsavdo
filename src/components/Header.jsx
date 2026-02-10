import { FiSearch, FiUser, FiHeart, FiShoppingBag } from "react-icons/fi";

export default function Header() {
  return (
    <header className="w-full border-b bg-blue-700">
      {/* Top line */}
      <div className="max-w-7xl mx-auto flex justify-between items-center text-sm py-2 px-4">
        <span className="text-gray-600">Topshirish punktlari</span>

        <div className="flex items-center gap-4">
          <a className="text-purple-600 hover:underline" href="#">
            Sotuvchi bo‘lish
          </a>
          <a className="text-purple-600 hover:underline" href="#">
            Topshirish punktini ochish
          </a>
          <a href="#">Savol-javob</a>
          <a href="#">Buyurtmalarim</a>
          <span className="flex items-center gap-1">🇺🇿 O‘zbekcha</span>
        </div>
      </div>

      {/* Main header */}
      <div className="max-w-7xl mx-auto flex items-center gap-6 py-4 px-4">
        {/* Logo */}
        <div className="flex items-center gap-2 text-purple-600 font-bold text-2xl">
          <div className="w-8 h-8 bg-purple-600 text-white flex items-center justify-center rounded-full">
            U
          </div>
          uzum market
        </div>

        {/* Catalog */}
        <button className="bg-purple-100 text-purple-600 px-4 py-2 rounded-lg font-medium">
          Katalog
        </button>

        {/* Search */}
        <div className="flex flex-1">
          <input
            type="text"
            placeholder="Mahsulotlar va turkumlar izlash"
            className="w-full border border-gray-300 rounded-l-lg px-4 py-2 outline-none"
          />
          <button className="bg-gray-100 border border-gray-300 rounded-r-lg px-4">
            <FiSearch size={20} />
          </button>
        </div>

        {/* Actions */}
        <div className="flex items-center gap-6">
          <div className="flex flex-col items-center text-sm">
            <FiUser size={22} />
            Kirish
          </div>

          <div className="flex flex-col items-center text-sm">
            <FiHeart size={22} />
            Saralangan
          </div>

          <div className="relative flex flex-col items-center text-sm">
            <FiShoppingBag size={22} />
            Savat
            <span className="absolute -top-2 -right-3 bg-purple-600 text-white text-xs w-5 h-5 flex items-center justify-center rounded-full">
              3
            </span>
          </div>
        </div>
      </div>

      {/* Categories */}
      <div className="max-w-7xl mx-auto flex gap-6 py-3 px-4 text-sm">
        <span>🔥 Hafta tovarlari</span>
        <span>❄️ Qishki kolleksiya</span>
        <span>💄 Sizning go‘zalligingiz</span>
        <span>🎸 Xobbi va ijod</span>
        <span>📱 Smartfonlari</span>
        <span>🏕️ Turizm, baliq ovi va ovchilik</span>
        <span>💻 Elektronika</span>
        <span>🏠 Maishiy texnika</span>
        <span>👕 Kiyim</span>
        <span>Yana ▾</span>
      </div>
    </header>
  );
}
