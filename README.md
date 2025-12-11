# Mini Marketplace

Imtihon uchun mo'ljallangan Mini Marketplace web-ilovasi. Bu loyiha Vite + React asosida qurilgan bo'lib, mahsulotlar bo'limi Vanilla JavaScript bilan, savat bo'limi esa React bilan boshqariladi.

## Texnologiyalar

- **Vite** - Build tool va dev server
- **React** - Savat (Cart) komponenti uchun
- **Vanilla JavaScript** - Mahsulotlar (Products) bo'limi uchun
- **Pure CSS** - Stillar uchun (Flex/Grid)
- **FakeStore API** - Mahsulotlar ma'lumotlari uchun

## Loyiha strukturasi

```
mini-marketplace/
├─ index.html           # Asosiy HTML fayl
├─ src/
│  ├─ main.jsx          # Entry point
│  ├─ App.jsx           # React App wrapper
│  ├─ components/
│  │  ├─ CartList.jsx   # Savat ro'yxati (React)
│  │  └─ CartItem.jsx   # Savat elementi (React)
│  ├─ products.js       # Mahsulotlar moduli (Vanilla JS)
│  └─ styles.css        # Barcha stillar (Pure CSS)
├─ package.json
├─ vite.config.ts
└─ README.md
```

## O'rnatish va ishga tushirish

### 1. Loyihani yuklab olish va bog'liqliklarni o'rnatish

```bash
# Loyiha papkasiga o'tish
cd mini-marketplace

# Bog'liqliklarni o'rnatish
npm install
```

### 2. Development serverni ishga tushirish

```bash
npm run dev
```

Server `http://localhost:8080` da ishga tushadi.

### 3. Production build

```bash
npm run build
```

Build qilingan fayllar `dist/` papkasida yaratiladi.

### 4. Build ni preview qilish

```bash
npm run preview
```

## Asosiy funksiyalar

### Mahsulotlar bo'limi (Vanilla JS)
- FakeStore API dan mahsulotlarni yuklash
- Har bir mahsulot uchun kartochka ko'rsatish
- "Savatga qo'shish" tugmasi
- API xatosida "n/a" ko'rsatish
- Tugma bosilganda visual feedback

### Savat bo'limi (React)
- `CartList` va `CartItem` komponentlari
- `useState` va `useEffect` hooks ishlatilgan
- Mahsulot qo'shish (+)
- Mahsulot kamaytirish (−)
- Mahsulotni butunlay o'chirish
- Umumiy mahsulotlar soni
- Umumiy summa hisobi

### Sinxronizatsiya
- localStorage kalit: `mini_cart`
- `CustomEvent('mini-cart-updated')` orqali Vanilla JS → React sinxronizatsiya
- `storage` event orqali boshqa tablar bilan sinxronizatsiya

## Responsive dizayn

- **Desktop (768px+)**: 2 ustunli layout (Products | Cart)
- **Mobile (<768px)**: Stacked layout (pastma-past)

## Accessibility (Qulaylik)

- Barcha rasmlarda `alt` atributi
- Tugmalarda `aria-label` atributi
- Fokus stillari (`focus-visible`)
- ARIA role va live region atributlari

## Tekshirish uchun checklist

- [x] Products - Vanilla JS bilan yozilgan
- [x] Cart - React bilan yozilgan
- [x] `useState` va `useEffect` ishlatilgan
- [x] localStorage kaliti: `mini_cart`
- [x] `mini-cart-updated` event sinxronizatsiya
- [x] API xatosida "n/a" ko'rsatiladi
- [x] Responsive dizayn
- [x] Accessibility atributlari
- [x] Pure CSS (Tailwind/UI kutubxonalarsiz)

## Muallif

Imtihon loyihasi - 2024
