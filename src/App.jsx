import React, { useState } from 'react';
import {
  MapPin,
  Clock,
  Percent,
  Star,
  ChevronLeft,
  ChevronRight,
  Heart,
  Plus,
  Minus,
  LocateFixed,
} from 'lucide-react';
import hero from './assets/hero.png';
const FoodSmashApp = () => {
  const [currentLanguage, setCurrentLanguage] = useState('en');
  const [currentSlide, setCurrentSlide] = useState(0);
  const [favorites, setFavorites] = useState(new Set());
  const [cartItems, setCartItems] = useState({});

  const translations = {
    en: {
      brand: 'FoodSmash',
      hero: {
        title: 'Are you starving?',
        subtitle:
          'Within a few clicks, find meals that are accessible near you',
        delivery: 'Delivery',
        pickup: 'Pickup',
        placeholder: 'Enter Your Address',
        button: 'Find Food',
      },
      features: {
        title: 'How does it work',
        steps: [
          {
            title: 'Select Location',
            desc: 'Choose the location where your food will be delivered.',
          },
          {
            title: 'Choose order',
            desc: 'Check over hundreds of menus to pick your favorite food',
          },
          {
            title: 'Pay advanced',
            desc: "It's quick, safe, and simple. Select several methods of payment",
          },
          {
            title: 'Enjoy meals',
            desc: 'Food is made and delivered directly to your home.',
          },
        ],
      },
      menu: {
        popular: 'Popular items',
        searchBy: 'Search by Food',
      },
      categories: ['Pizza', 'Burger', 'Noodles', 'Sub-sandwich', 'Chowmein', 'Steak'],
      delivery: {
        daily: 'Daily Discounts',
        live: 'Live Tracking',
        quick: 'Quick Delivery',
      },
      deals: {
        crispy: 'Best deals Crispy Sandwiches',
        crispyDesc:
          'Enjoy the large size of sandwiches. Complete your meal with fries.',
        order: 'ORDER NOW',
        celebrate: 'Celebrate parties with Fried Chicken',
        celebrateDesc:
          'Fried chicken is a dish consisting of chicken pieces that have been coated with seasoned flour. Check out our delicious fried chicken!',
      },
    },
    uz: {
      brand: 'FoodSmash',
      hero: {
        title: 'Ochsiz qoldingizmi?',
        subtitle: 'Bir necha marta bosish bilan yaqin atrofdan taom toping',
        delivery: 'Yetkazib berish',
        pickup: 'Olib ketish',
        placeholder: 'Manzilingizni kiriting',
        button: 'Taom topish',
      },
      features: {
        title: 'Qanday ishlaydi',
        steps: [
          {
            title: 'Joylashuvni tanlang',
            desc: 'Taomingiz yetkazib beriladigan joyni tanlang.',
          },
          {
            title: 'Buyurtma tanlang',
            desc: "Sevimli taomingizni tanlash uchun yuzlab menuni ko'rib chiqing",
          },
          {
            title: "Oldindan to'lang",
            desc: "Bu tez, xavfsiz va oddiy. Bir nechta to'lov usullarini tanlang",
          },
          {
            title: 'Taomdan bahramand bo\'ling',
            desc: "Taom tayyorlanadi va to'g'ridan-to'g'ri uyingizga yetkaziladi.",
          },
        ],
      },
      menu: {
        popular: 'Mashhur taomlar',
        searchBy: "Taom bo'yicha qidirish",
      },
      categories: ['Pitsa', 'Burger', 'Noodles', 'Sub-sandvich', 'Chowmein', 'Bifshteks'],
      delivery: {
        daily: 'Kunlik chegirmalar',
        live: 'Jonli kuzatuv',
        quick: 'Tez yetkazib berish',
      },
      deals: {
        crispy: 'Eng yaxshi takliflar Crispy Sandvichlar',
        crispyDesc:
          "Katta o'lchamli sendvichlardan bahramand bo'ling. Taomingizni kartoshka fri bilan to'ldiring.",
        order: 'HOZIROQ BUYURTMA',
        celebrate: 'Qovurilgan tovuq bilan bayram nishonlang',
        celebrateDesc:
          "Qovurilgan tovuq - ziravorli un bilan qoplangan tovuq bo'laklaridan iborat taom. Bizning mazali qovurilgan tovuqlarimizni sinab ko'ring!",
      },
    },
    ru: {
      brand: 'FoodSmash',
      hero: {
        title: 'Вы голодны?',
        subtitle:
          'В несколько кликов найдите еду, которая доступна рядом с вами',
        delivery: 'Доставка',
        pickup: 'Самовывоз',
        placeholder: 'Введите ваш адрес',
        button: 'Найти еду',
      },
      features: {
        title: 'Как это работает',
        steps: [
          {
            title: 'Выберите местоположение',
            desc: 'Выберите место, куда будет доставлена ваша еда.',
          },
          {
            title: 'Выберите заказ',
            desc: 'Просмотрите сотни меню, чтобы выбрать любимую еду',
          },
          {
            title: 'Оплатите заранее',
            desc: 'Это быстро, безопасно и просто. Выберите несколько способов оплаты',
          },
          {
            title: 'Наслаждайтесь едой',
            desc: 'Еда готовится и доставляется прямо к вам домой.',
          },
        ],
      },
      menu: {
        popular: 'Популярные блюда',
        searchBy: 'Поиск по еде',
      },
      categories: ['Пицца', 'Бургер', 'Лапша', 'Суб-сэндвич', 'Чаумин', 'Стейк'],
      delivery: {
        daily: 'Ежедневные скидки',
        live: 'Отслеживание в реальном времени',
        quick: 'Быстрая доставка',
      },
      deals: {
        crispy: 'Лучшие предложения Хрустящие сэндвичи',
        crispyDesc:
          'Наслаждайтесь большими сэндвичами. Дополните свою еду картофелем фри.',
        order: 'ЗАКАЗАТЬ СЕЙЧАС',
        celebrate: 'Отмечайте праздники с жареной курицей',
        celebrateDesc:
          'Жареная курица — это блюдо из кусочков курицы, покрытых приправленной мукой. Попробуйте нашу вкусную жареную курицу!',
      },
    },
  };

  const popularItems = [
    { id: 1, name: 'Cheese Burger', price: 12.95, image: hero, rating: 4.8, time: '15–20 min' },
    { id: 2, name: "Toffe's Cake", price: 14.95, image: hero, rating: 4.9, time: '25–30 min' },
    { id: 3, name: 'Dancake', price: 11.95, image: hero, rating: 4.7, time: '20–25 min' },
    { id: 4, name: 'Crispy Sandwiches', price: 15.95, image: hero, rating: 4.8, time: '10–15 min' },
    { id: 5, name: 'Thai Soup', price: 12.75, image: hero, rating: 4.6, time: '15–20 min' },
  ];

  const t = translations[currentLanguage];

  const toggleFavorite = (id) => {
    const next = new Set(favorites);
    next.has(id) ? next.delete(id) : next.add(id);
    setFavorites(next);
  };

  const updateCart = (id, change) => {
    setCartItems((prev) => ({ ...prev, [id]: Math.max(0, (prev[id] || 0) + change) }));
  };

  const maxOffset = Math.max(0, popularItems.length - 5);
  const nextSlide = () => setCurrentSlide((p) => (p + 1 > maxOffset ? 0 : p + 1));
  const prevSlide = () => setCurrentSlide((p) => (p - 1 < 0 ? maxOffset : p - 1));

  return (
    <div className="min-h-screen bg-neutral-50 text-neutral-900">
      <header className="sticky top-0 z-50 bg-white/80 backdrop-blur border-b border-neutral-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-2xl bg-orange-500 grid place-items-center shadow-sm">
              <span className="text-white text-lg">🍽</span>
            </div>
            <span className="text-xl font-semibold tracking-tight">{t.brand}</span>
          </div>

          <div className="flex items-center gap-3">
            <select
              value={currentLanguage}
              onChange={(e) => setCurrentLanguage(e.target.value)}
              className="h-9 rounded-full border border-neutral-300 px-3 text-sm focus:outline-none focus:ring-2 focus:ring-orange-500"
            >
              <option value="en">English</option>
              <option value="uz">O'zbek</option>
              <option value="ru">Русский</option>
            </select>
            <button className="h-9 rounded-full px-4 text-sm text-neutral-700 hover:text-neutral-900">Login</button>
            <button className="h-9 rounded-full px-4 text-sm bg-neutral-900 text-white hover:bg-neutral-800 shadow-sm">
              Sign up
            </button>
          </div>
        </div>
      </header>

      <section className="relative isolate overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-orange-400 via-orange-500 to-amber-400" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="text-white">
              <h1 className="text-4xl lg:text-6xl font-extrabold leading-tight tracking-tight drop-shadow-sm">
                {t.hero.title}
              </h1>
              <p className="mt-4 text-lg lg:text-xl/8 opacity-95 max-w-xl">
                {t.hero.subtitle}
              </p>

              <div className="mt-8 bg-white text-neutral-900 rounded-2xl p-4 lg:p-5 shadow-xl/30 shadow-orange-900/10 w-full max-w-xl">
                <div className="flex gap-3 mb-4">
                  <button className="flex items-center gap-2 h-9 px-4 rounded-full bg-orange-100 text-orange-600 font-medium">
                    <div className="w-5 h-5 rounded-full bg-orange-500 grid place-items-center">
                      <div className="w-1.5 h-1.5 bg-white rounded-full" />
                    </div>
                    {t.hero.delivery}
                  </button>
                  <button className="flex items-center gap-2 h-9 px-4 rounded-full border border-neutral-200 text-neutral-600 hover:bg-neutral-50">
                    <div className="w-5 h-5 rounded-full border border-neutral-300" />
                    {t.hero.pickup}
                  </button>
                </div>

                <div className="flex gap-2">
                  <div className="flex-1 relative">
                    <input
                      type="text"
                      placeholder={t.hero.placeholder}
                      className="w-full h-12 rounded-xl border border-neutral-300 pl-11 pr-3 focus:outline-none focus:ring-2 focus:ring-orange-500"
                    />
                    <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-neutral-400" />
                  </div>
                  <button className="h-12 px-5 rounded-xl bg-neutral-900 text-white font-semibold hover:bg-neutral-800">
                    {t.hero.button}
                  </button>
                </div>

                <div className="mt-3 flex items-center gap-4 text-sm text-neutral-600">
                  <span className="inline-flex items-center gap-1.5"><LocateFixed className="w-4 h-4" /> 1 km radius</span>
                  <span className="inline-block w-1 h-1 rounded-full bg-neutral-300" />
                  <span>Open now • 150+ options</span>
                </div>
              </div>
            </div>

            <div className="relative">
              <div className="relative w-[22rem] h-[22rem] lg:w-[26rem] lg:h-[26rem] mx-auto">
                <div className="absolute inset-0 rounded-full bg-black/10 rotate-3" />
                <div className="absolute inset-4 rounded-full bg-white shadow-2xl overflow-hidden">
                  <img src={hero} alt="Delicious food" className="w-full h-full object-cover" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-14 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
            {[
              { name: 'Greens Vege', time: '5 mins Remaining' },
              { name: 'Avery Vege', time: '6 mins Remaining' },
              { name: 'Braks Vege', time: '7 mins Remaining' },
              { name: 'Braks Vege', time: '8 mins Remaining' },
            ].map((item, idx) => (
              <div key={idx} className="relative rounded-2xl overflow-hidden group cursor-pointer shadow-sm hover:shadow-md transition-shadow">
                <div className="h-44 bg-neutral-200">
                  <img src={hero} alt={item.name} className="w-full h-full object-cover" />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent opacity-90" />
                <div className="absolute bottom-0 left-0 right-0 p-4">
                  <h3 className="text-white font-semibold tracking-tight drop-shadow-sm">{item.name}</h3>
                  <p className="text-amber-300 text-sm">{item.time}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-neutral-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold tracking-tight">{t.features.title}</h2>
          <div className="mt-10 grid md:grid-cols-4 gap-8">
            {t.features.steps.map((step, index) => (
              <div key={index} className="text-center px-2">
                <div className="w-16 h-16 mx-auto rounded-2xl bg-orange-100 grid place-items-center mb-4">
                  {index === 0 && <MapPin className="w-8 h-8 text-orange-600" />}
                  {index === 1 && <Star className="w-8 h-8 text-orange-600" />}
                  {index === 2 && <span className="text-orange-600 text-2xl font-bold">$</span>}
                  {index === 3 && <span className="text-orange-600 text-2xl">😋</span>}
                </div>
                <h3 className="font-semibold text-lg">{step.title}</h3>
                <p className="text-neutral-600 mt-1 text-sm leading-6">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-3xl font-bold tracking-tight">{t.menu.popular}</h2>
            <div className="flex gap-2">
              <button onClick={prevSlide} className="h-9 w-9 grid place-items-center rounded-full bg-orange-100 text-orange-600 hover:bg-orange-200">
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button onClick={nextSlide} className="h-9 w-9 grid place-items-center rounded-full bg-orange-100 text-orange-600 hover:bg-orange-200">
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
            {popularItems.slice(currentSlide, currentSlide + 5).map((item) => (
              <div key={item.id} className="rounded-2xl border border-neutral-200 bg-white overflow-hidden hover:shadow-md transition-shadow">
                <div className="relative h-36 bg-neutral-100">
                  <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                  <button
                    onClick={() => toggleFavorite(item.id)}
                    className="absolute top-2 right-2 h-8 w-8 grid place-items-center rounded-full bg-white/90 border border-neutral-200 hover:bg-white"
                  >
                    <Heart className={`w-4 h-4 ${favorites.has(item.id) ? 'text-red-500 fill-red-500' : 'text-neutral-400'}`} />
                  </button>
                </div>
                <div className="p-4">
                  <h3 className="font-semibold text-lg leading-tight line-clamp-1">{item.name}</h3>
                  <div className="mt-2 flex items-center justify-between">
                    <span className="text-2xl font-bold text-orange-600">${item.price}</span>
                    <div className="flex items-center gap-1">
                      <Star className="w-4 h-4 text-amber-400 fill-amber-400" />
                      <span className="text-sm text-neutral-600">{item.rating}</span>
                    </div>
                  </div>
                  <div className="mt-3 flex items-center justify-between">
                    <span className="text-sm text-neutral-500 flex items-center gap-1"><Clock className="w-4 h-4" /> {item.time}</span>
                    <div className="flex items-center gap-2">
                      {cartItems[item.id] > 0 && (
                        <>
                          <button
                            onClick={() => updateCart(item.id, -1)}
                            className="h-8 w-8 grid place-items-center rounded-full bg-orange-100 text-orange-600 hover:bg-orange-200"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="min-w-[1.5rem] text-center text-sm font-medium">{cartItems[item.id]}</span>
                        </>
                      )}
                      <button
                        onClick={() => updateCart(item.id, 1)}
                        className="h-8 w-8 grid place-items-center rounded-full bg-orange-600 text-white hover:bg-orange-700"
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-10 bg-orange-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-6">
            {[{
              icon: <Percent className="w-5 h-5 text-white" />, label: t.delivery.daily
            }, {
              icon: <MapPin className="w-5 h-5 text-white" />, label: t.delivery.live
            }, {
              icon: <Clock className="w-5 h-5 text-white" />, label: t.delivery.quick
            }].map((it, i) => (
              <div key={i} className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-orange-600 grid place-items-center shadow-sm">
                  {it.icon}
                </div>
                <span className="font-semibold">{it.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-14 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-6">
          <div className="relative overflow-hidden rounded-3xl p-8 bg-gradient-to-r from-orange-50 to-amber-100 border border-orange-100">
            <div className="relative z-10 max-w-md">
              <h3 className="text-2xl font-bold tracking-tight">{t.deals.crispy}</h3>
              <p className="mt-2 text-neutral-600">{t.deals.crispyDesc}</p>
              <button className="mt-6 h-11 px-6 rounded-xl bg-orange-600 text-white font-semibold hover:bg-orange-700">
                {t.deals.order}
              </button>
            </div>
            <img src={hero} alt="Crispy Sandwich" className="absolute right-0 top-0 h-full w-1/2 object-cover" />
          </div>

          <div className="relative overflow-hidden rounded-3xl p-8 bg-gradient-to-r from-rose-50 to-orange-100 border border-rose-100">
            <div className="relative z-10 max-w-md">
              <h3 className="text-2xl font-bold tracking-tight">{t.deals.celebrate}</h3>
              <p className="mt-2 text-neutral-600">{t.deals.celebrateDesc}</p>
              <button className="mt-6 h-11 px-6 rounded-xl bg-orange-600 text-white font-semibold hover:bg-orange-700">
                {t.deals.order}
              </button>
            </div>
            <img src={hero} alt="Fried Chicken" className="absolute right-0 top-0 h-full w-1/2 object-cover" />
          </div>
        </div>
      </section>

      <section className="py-16 bg-neutral-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold tracking-tight">{t.menu.searchBy}</h2>
          <div className="mt-10 grid grid-cols-3 md:grid-cols-6 gap-5">
            {t.categories.map((category, index) => (
              <div key={index} className="rounded-2xl p-4 hover:bg-white hover:shadow-md transition-all cursor-pointer">
                <div className="w-16 h-16 mx-auto rounded-full bg-orange-100 grid place-items-center mb-3">
                  <img src={hero} alt={category} className="w-8 h-8 rounded-full object-cover" />
                </div>
                <span className="text-sm font-medium">{category}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <footer className="bg-neutral-950 text-neutral-200 py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <h4 className="font-semibold mb-4">Company</h4>
              <ul className="space-y-2 text-sm text-neutral-400">
                <li>About us</li>
                <li>Team</li>
                <li>Careers</li>
                <li>Contact</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Contact</h4>
              <ul className="space-y-2 text-sm text-neutral-400">
                <li>Help & Support</li>
                <li>Partner with us</li>
                <li>Ride with us</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Legal</h4>
              <ul className="space-y-2 text-sm text-neutral-400">
                <li>Terms & Conditions</li>
                <li>Refund & Cancellation</li>
                <li>Privacy Policy</li>
                <li>Cookie Policy</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Follow Us</h4>
              <p className="text-sm text-neutral-400 mb-4">Receive exclusive offers in your mailbox</p>
              <div className="flex gap-2">
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="flex-1 h-10 rounded-lg bg-neutral-900 text-neutral-100 text-sm px-3 border border-neutral-800 focus:outline-none focus:ring-2 focus:ring-orange-600"
                />
                <button className="h-10 px-4 rounded-lg bg-orange-600 text-white text-sm hover:bg-orange-700">Subscribe</button>
              </div>
            </div>
          </div>
          <div className="border-t border-neutral-800 mt-10 pt-8 text-center">
            <p className="text-sm text-neutral-500">All rights Reserved © {t.brand}, 2024</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default FoodSmashApp;
