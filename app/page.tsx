import Image from "next/image";
import Link from "next/link";
import { client } from "@/sanity/lib/client";
import { urlFor } from "@/sanity/lib/image";
import Header from "@/app/components/Header";

interface Card {
  _id: string;
  title: string;
  slug: { current: string };
  price: number;
  image: any;
  condition: string;
  rarity: string;
  category: string;
  gradingSystem?: string;
  grade?: number;
}

async function getCards() {
  const query = `*[_type == "card"] | order(publishedAt desc) {
    _id,
    title,
    slug,
    price,
    image,
    condition,
    rarity,
    category,
    gradingSystem,
    grade
  }`;
  return await client.fetch(query);
}

export default async function Home() {
  const cards: Card[] = await getCards();

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-950 via-gray-900 to-gray-950 text-white">
      {/* Header */}
      <Header />

      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-6 py-20 text-center">
        <h2 className="text-5xl md:text-6xl font-black mb-6 leading-tight">
          Discover Rare{" "}
          <span className="bg-gradient-to-r from-blue-400 to-blue-600 bg-clip-text text-transparent">
            Trading Cards
          </span>
        </h2>
        <p className="text-xl text-gray-300 max-w-2xl mx-auto mb-8 leading-relaxed">
          Browse our curated collection of premium trading cards. From mint condition classics to ultra-rare finds, everything you're looking for is here.
        </p>
      </section>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-6 pb-20">
        {cards && cards.length > 0 ? (
          <>
            <div className="mb-12 flex items-center justify-between">
              <div>
                <h3 className="text-3xl font-black text-white">Featured Collection</h3>
                <p className="text-gray-400 mt-2">Explore {cards.length} premium cards</p>
              </div>
            </div>

            {/* Cards Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {cards.map((card) => (
                <Link key={card._id} href={`/card/${card.slug.current}`}>
                  <div className="group h-full bg-gradient-to-br from-gray-800 to-gray-900 rounded-xl overflow-hidden hover:shadow-2xl hover:shadow-blue-900/40 transition-all duration-300 cursor-pointer border border-gray-700/50 hover:border-blue-500/50 hover:scale-105">
                    {/* Image Container */}
                    <div className="relative h-64 w-full overflow-hidden bg-gray-800">
                      {card.image ? (
                        <Image
                          src={urlFor(card.image).url()}
                          alt={card.title}
                          fill
                          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                          className="object-cover group-hover:scale-125 transition-transform duration-500"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center text-gray-500">
                          <div className="text-center">
                            <div className="text-4xl mb-2">🎴</div>
                            <p>No image</p>
                          </div>
                        </div>
                      )}
                      {/* Overlay */}
                      <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-transparent to-transparent opacity-60 group-hover:opacity-40 transition-opacity" />
                    </div>

                    {/* Card Info */}
                    <div className="p-5">
                      <h3 className="font-bold text-lg text-white line-clamp-2 group-hover:text-blue-300 transition-colors h-14 leading-7">
                        {card.title}
                      </h3>

                      {/* Condition & Rarity */}
                      <div className="flex gap-2 mt-4 flex-wrap">
                        {card.category && (
                          <span className="text-xs px-2 py-1 bg-indigo-900/50 text-indigo-200 rounded-md border border-indigo-700/50 font-medium capitalize">
                            {card.category === 'mtg' ? 'MTG' : card.category === 'yugioh' ? 'Yu-Gi-Oh!' : card.category}
                          </span>
                        )}
                        {card.gradingSystem && card.gradingSystem !== 'none' && (
                          <span className={`text-xs px-2 py-1 rounded-md border font-medium ${
                            card.gradingSystem === 'psa' ? 'bg-yellow-900/50 text-yellow-200 border-yellow-700/50' :
                            card.gradingSystem === 'bgs' ? 'bg-red-900/50 text-red-200 border-red-700/50' :
                            card.gradingSystem === 'sgc' ? 'bg-cyan-900/50 text-cyan-200 border-cyan-700/50' :
                            'bg-orange-900/50 text-orange-200 border-orange-700/50'
                          }`}>
                            {card.gradingSystem?.toUpperCase()}{card.grade ? ` ${card.grade}` : ''}
                          </span>
                        )}
                        {card.condition && (
                          <span className="text-xs px-2 py-1 bg-blue-900/50 text-blue-200 rounded-md border border-blue-700/50 font-medium">
                            {card.condition.replace(/_/g, " ")}
                          </span>
                        )}
                        {card.rarity && (
                          <span className="text-xs px-2 py-1 bg-purple-900/50 text-purple-200 rounded-md border border-purple-700/50 font-medium">
                            {card.rarity}
                          </span>
                        )}
                      </div>

                      {/* Price */}
                      <div className="mt-5 pt-4 border-t border-gray-700/50">
                        <p className="text-2xl font-black text-blue-400">${card.price.toFixed(2)}</p>
                      </div>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </>
        ) : (
          <div className="text-center py-32">
            <div className="text-6xl mb-4">📭</div>
            <p className="text-gray-400 text-lg">No cards available yet. Check back soon!</p>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-gray-800/50 bg-gray-900/50 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-6 py-12">
          <div className="grid grid-cols-4 gap-8 mb-8">
            <div>
              <h4 className="font-bold text-white mb-4">Shop</h4>
              <ul className="space-y-2 text-gray-400 text-sm">
                <li><a href="#" className="hover:text-blue-400 transition">All Cards</a></li>
                <li><a href="#" className="hover:text-blue-400 transition">Categories</a></li>
                <li><a href="#" className="hover:text-blue-400 transition">New Arrivals</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold text-white mb-4">Support</h4>
              <ul className="space-y-2 text-gray-400 text-sm">
                <li><a href="#" className="hover:text-blue-400 transition">Contact Us</a></li>
                <li><a href="#" className="hover:text-blue-400 transition">FAQ</a></li>
                <li><a href="#" className="hover:text-blue-400 transition">Shipping</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold text-white mb-4">Info</h4>
              <ul className="space-y-2 text-gray-400 text-sm">
                <li><a href="#" className="hover:text-blue-400 transition">About</a></li>
                <li><a href="#" className="hover:text-blue-400 transition">Privacy</a></li>
                <li><a href="#" className="hover:text-blue-400 transition">Terms</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold text-white mb-4">Follow</h4>
              <ul className="space-y-2 text-gray-400 text-sm">
                <li><a href="#" className="hover:text-blue-400 transition">Twitter</a></li>
                <li><a href="#" className="hover:text-blue-400 transition">Instagram</a></li>
                <li><a href="#" className="hover:text-blue-400 transition">Discord</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800/50 pt-8 flex justify-between items-center">
            <p className="text-gray-500 text-sm">© 2026 Cardsies. All rights reserved.</p>
            <p className="text-gray-500 text-sm">Made with ❤️ for card collectors</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
