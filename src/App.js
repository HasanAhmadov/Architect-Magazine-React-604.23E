import React, { useState } from 'react';
import { Search, Menu, X } from 'lucide-react';

const App = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const popularPosts = [
    { id: 1, title: 'Vangio House By LWPAC in Canada', image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800' },
    { id: 2, title: 'Sunrise Expanse Hotel in USA', image: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=800' },
    { id: 3, title: 'Stargaze Resort & Spa in USA', image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800' },
    { id: 4, title: 'Royal Blossom Hotel & Spa in USA', image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=800' },
    { id: 5, title: 'Sunset Shack Hotel in Spain', image: 'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=800' },
    { id: 6, title: 'Glorious Expanse Hotel in France', image: 'https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=800' }
  ];

  const clients = [
    { name: 'NATIONAL POST', style: 'font-serif' },
    { name: 'Dryme', style: 'font-cursive italic' },
    { name: 'HOUSE & HOME', style: 'font-sans' },
    { name: 'Journy', style: 'font-cursive italic' }
  ];

  const hotNews = [
    { id: 1, title: 'Prophecy Hotel & Spa in Emirate', image: 'https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=800', description: 'Amazing Gabion ideas for Outdoors A Gabion is a cage box or cylinder filled with rocks, concrete, or sometimes sand and soil and it is a great way to decorate your outdoor.' },
    { id: 2, title: 'Nebula Hotel in Spain', image: 'https://images.unsplash.com/photo-1513584684374-8bab748fbf90?w=800', description: 'Amazing Gabion ideas for Outdoors A Gabion is a cage box or cylinder filled with rocks.' },
    { id: 3, title: 'Western Pyramid Resort in Egypt', image: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=800', description: 'Amazing Gabion ideas for Outdoors A Gabion is a cage box or cylinder filled with rocks, concrete, or sometimes sand and soil and it is a great way to decorate your outdoor.' },
    { id: 4, title: 'Grand Meadows Resort in Maldives', image: 'https://images.unsplash.com/photo-1540541338287-41700207dee6?w=800', description: 'Amazing Gabion ideas for Outdoors A Gabion is a cage box or cylinder filled with rocks, concrete, or sometimes sand and soil.' },
    { id: 5, title: 'Wanderlust Resort in Tenerife', image: 'https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?w=800', description: 'Amazing Gabion ideas for Outdoors A Gabion is a cage box or cylinder filled with rocks, concrete, or sometimes sand and soil.' },
    { id: 6, title: 'Twin Sanctuary Hotel in Great Britain', image: 'https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?w=800', description: 'Amazing Gabion ideas for Outdoors A Gabion is a cage box or cylinder filled with rocks, concrete.' },
    { id: 7, title: 'Prism Hotel in Ireland', image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800', description: 'Amazing Gabion ideas for Outdoors A Gabion is a cage box or cylinder filled with rocks.' },
    { id: 8, title: "King's Shroud Resort in Spain", image: 'https://images.unsplash.com/photo-1564501049412-61c2a3083791?w=800', description: 'Amazing Gabion ideas for Outdoors A Gabion is a cage box or cylinder filled with rocks, concrete, or sometimes sand.' }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-gray-900 text-white sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-2">
              <div className="text-cyan-400 text-2xl font-bold">A</div>
              <span className="text-xl font-semibold">Architect</span>
            </div>
            
            <div className="hidden md:flex items-center space-x-8">
              <a href="#" className="text-red-500 hover:text-red-400 font-semibold">HOVER</a>
              <a href="#" className="text-cyan-600 hover:text-cyan-400">HOME</a>
              <a href="#" className="hover:text-gray-300">ARCHITECTURE DESIGN</a>
              <a href="#" className="hover:text-gray-300">STRANGE BUILDINGS</a>
              <a href="#" className="hover:text-gray-300">MAGAZINE</a>
              <a href="#" className="hover:text-gray-300">BLOG</a>
              <a href="#" className="hover:text-gray-300">NEWS</a>
            </div>

            <button className="hidden md:block hover:text-gray-300">
              <Search size={20} />
            </button>

            <button 
              className="md:hidden"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>

          {mobileMenuOpen && (
            <div className="md:hidden pb-4">
              <a href="#" className="block py-2 text-red-500">HOVER</a>
              <a href="#" className="block py-2">HOME</a>
              <a href="#" className="block py-2">ARCHITECTURE DESIGN</a>
              <a href="#" className="block py-2">STRANGE BUILDINGS</a>
              <a href="#" className="block py-2">MAGAZINE</a>
              <a href="#" className="block py-2">BLOG</a>
              <a href="#" className="block py-2">NEWS</a>
            </div>
          )}
        </div>
      </nav>

      <div 
        className="relative h-96 bg-cover bg-center"
        style={{ backgroundImage: "url('https://images.unsplash.com/photo-1480714378408-67cf0d13bc1b?w=1600')" }}
      >
        <div className="absolute inset-0 bg-black bg-opacity-50"></div>
        <div className="relative h-full flex flex-col items-center justify-center text-white px-4">
          <h1 className="text-3xl md:text-5xl font-bold text-center mb-8">
            THE LATEST NEWS ON DESIGN & ARCHITECTURE
          </h1>
          <div className="flex flex-col sm:flex-row gap-4">
            <button className="bg-green-500 hover:bg-green-600 px-8 py-3 rounded font-semibold transition">
              Subscribe Now
            </button>
            <button className="bg-cyan-500 hover:bg-cyan-600 px-8 py-3 rounded font-semibold transition">
              Best Articles
            </button>
          </div>
        </div>
      </div>

      <section className="max-w-7xl mx-auto px-4 py-16">
        <h2 className="text-3xl font-bold text-center mb-12 text-cyan-500">
          MOST POPULAR POSTS
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {popularPosts.map(post => (
            <div key={post.id} className="bg-white rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition group cursor-pointer">
              <div className="h-64 overflow-hidden">
                <img 
                  src={post.image} 
                  alt={post.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition duration-300"
                />
              </div>
              <div className="p-4">
                <h3 className="font-semibold text-gray-800">{post.title}</h3>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section 
        className="relative py-20"
        style={{ backgroundImage: "url('https://images.unsplash.com/photo-1497366811353-6870744d04b2?w=1600')" }}
      >
        <div className="absolute inset-0 bg-black bg-opacity-70"></div>
        <div className="relative max-w-7xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12 text-white">
            OUR MOST POPULAR CLIENTS
          </h2>
          <div className="flex flex-wrap justify-center items-center gap-12">
            {clients.map((client, idx) => (
              <div key={idx} className={`text-white text-2xl ${client.style}`}>
                {client.name}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <h2 className="text-3xl font-bold text-center mb-12 text-cyan-500">
          TOP RATED
        </h2>
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <img src="https://images.unsplash.com/photo-1562832135-14a35d25edef?w=600" alt="Top rated 1" className="w-full h-48 object-cover rounded-lg" />
            <img src="https://images.unsplash.com/photo-1566073771259-6a8506099945?w=600" alt="Top rated 2" className="w-full h-48 object-cover rounded-lg" />
            <img src="https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=600" alt="Top rated 3" className="w-full h-48 object-cover rounded-lg" />
            <img src="https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=600" alt="Top rated 4" className="w-full h-48 object-cover rounded-lg" />
          </div>
        </div>
      </section>

<section className="max-w-7xl mx-auto px-4 py-16">
  <h2 className="text-3xl font-bold text-center mb-12 text-cyan-500">
    HOT NEWS
  </h2>
  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
    {hotNews.map(news => (
      <div key={news.id} className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition min-h-[200px]">
        <div className="md:flex h-full">
          <div className="md:w-2/5">
            <img 
              src={news.image} 
              alt={news.title}
              className="w-full h-48 md:h-full object-cover"
            />
          </div>
          <div className="p-6 md:w-3/5 flex flex-col justify-between">
            <h3 className="text-xl font-bold mb-3 text-gray-800">{news.title}</h3>
            <p className="text-gray-600 text-sm leading-relaxed flex-grow">{news.description}</p>
          </div>
        </div>
      </div>
    ))}
  </div>
</section>

      <footer className="bg-gray-900 text-white py-8">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <p className="text-gray-400">
            All Rights Reserved © 2025 ASOIU · Developed by Hasan Ahmadov 604.23E
          </p>
          <div className="mt-4 flex justify-center items-center gap-2">
            <span className="text-red-500">❤️</span>
            <span className="font-semibold">ASOIU</span>
            <span className="text-red-500">❤️</span>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;