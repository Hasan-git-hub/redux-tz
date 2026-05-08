# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.

# redux-tz

# TZ-Mashq

🛠 Texnik Topshiriq (TZ): Admin Panel (CRUD)
1. Loyiha maqsadi
JSON Server’dan foydalangan holda mahsulotlar (yoki foydalanuvchilar) ro'yxatini boshqaradigan kichik admin panel yaratish. Barcha state-management Redux Toolkit (RTK) va createAsyncThunk orqali amalga oshiriladi.

2. Texnologiyalar steki
Frontend: React.js, Redux Toolkit.

Backend: JSON Server (soxta API).

HTTP Client: Axios.

UI kutubxona: Ant Design yoki Tailwind CSS (ixtiyoriy).

3. Ma'lumotlar strukturasi (db.json)
Serverda quyidagi ko'rinishdagi ma'lumotlar bo'lishi kerak:

JSON
{
  "products": [
    { "id": 1, "title": "iPhone 15", "price": 1200, "category": "Electronics" },
    { "id": 2, "title": "MacBook Pro", "price": 2500, "category": "Laptops" }
  ]
}
4. Redux Store va Slice Logic
Sliceda quyidagi holatlar (states) bo'lishi shart:

items: Ma'lumotlar massivi.

isLoading: Yuklanish holati (boolean).

error: Xatolik xabari (string).

Amalga oshirilishi kerak bo'lgan Thunk'lar:

GET (fetchAll): Barcha mahsulotlarni olish va itemsni to'ldirish.

POST (addItem): Yangi mahsulot qo'shish va stateni yangilash.

DELETE (deleteItem): ID bo'yicha o'chirish va itemsdan olib tashlash.

PUT/PATCH (updateItem): Ma'lumotni tahrirlash.

5. Funktsional talablar (UI)
Funksiya Tavsif
Dashboard Jami mahsulotlar soni va statistikani ko'rsatish.
List View Mahsulotlarni jadval (Table) ko'rinishida chiqarish.
Create Form Yangi mahsulot qo'shish uchun modal yoki alohida sahifa.
Delete Action Har bir qatorda "O'chirish" tugmasi va tasdiqlash (Confirm) oynasi.
Edit Action Mavjud ma'lumotni tahrirlash (inputlarga eski qiymatni yuklash).
6. API Endpointlari
GET /products - Ma'lumotlarni o'qish.

POST /products - Yangi ma'lumot yuborish.

DELETE /products/:id - O'chirish.

PUT /products/:id - To'liq yangilash.

7. Loyiha strukturasi (Tavsiya)
Plaintext
src/
├── store/
│   ├── index.js          # Store konfiguratsiyasi
│   └── productSlice.js   # AsyncThunks va Reducers
├── components/
│   ├── ProductTable.jsx  # Ro'yxat
│   ├── ProductForm.jsx   # Qo'shish/Tahrirlash
│   └── Loader.jsx        # Spinner
├── App.js
└── index.js
8. Kutilayotgan natija
Foydalanuvchi admin panelga kirganda ma'lumotlar avtomatik yuklanadi. Yangi mahsulot qo'shilganda sahifa yangilanmasdan (refresh) ro'yxatda paydo bo'ladi. O'chirish tugmasi bosilganda serverdan va UI'dan darhol o'chadi. Xatolik yuz berganda (masalan, server o'chiq bo'lsa) foydalanuvchiga "Xatolik yuz berdi" xabari chiqishi kerak.