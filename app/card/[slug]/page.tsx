import Image from "next/image";
import Link from "next/link";
import { client } from "@/sanity/lib/client";
import { urlFor } from "@/sanity/lib/image";
import { notFound } from "next/navigation";
import AddToCartButton from "@/app/components/AddToCartButton";
import Header from "@/app/components/Header";

interface Card {
  _id: string;
  title: string;
  slug: { current: string };
  description: string;
  price: number;
  image: any;
  condition: string;
  rarity: string;
  quantity: number;
  setName?: string;
  cardNumber?: string;
  category: string;
  gradingSystem?: string;
  grade?: number;
  gradeSubgrades?: {
    centering?: number;
    corners?: number;
    edges?: number;
    surface?: number;
  };
}

async function getCard(slug: string) {
  const query = `*[_type == "card" && slug.current == $slug][0] {
    _id,
    title,
    slug,
    description,
    price,
    image,
    condition,
    rarity,
    quantity,
    setName,
    cardNumber,
    category,
    gradingSystem,
    grade,
    gradeSubgrades
  }`;
  try {
    console.log('Querying for slug:', slug);
    const result = await client.fetch(query, { slug: slug });
    console.log('Query result:', result);
    return result;
  } catch (error) {
    console.error('Error fetching card:', error);
    return null;
  }
}

export const dynamicParams = true;

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const card = await getCard(slug);
  if (!card) return { title: "Card Not Found" };
  return {
    title: `${card.title} | Cardsies`,
    description: card.description,
  };
}

export default async function CardPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const card: Card | null = await getCard(slug);

  if (!card) {
    notFound();
  }

  const isInStock = card.quantity > 0;
  const conditionColor = {
    mint: "bg-green-900/20 text-green-300 border-green-700/50",
    near_mint: "bg-emerald-900/20 text-emerald-300 border-emerald-700/50",
    lightly_played: "bg-blue-900/20 text-blue-300 border-blue-700/50",
    moderately_played: "bg-yellow-900/20 text-yellow-300 border-yellow-700/50",
    heavily_played: "bg-orange-900/20 text-orange-300 border-orange-700/50",
    poor: "bg-red-900/20 text-red-300 border-red-700/50",
  }[card.condition as keyof typeof conditionColor] || "bg-gray-700/20 text-gray-300";

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-950 via-gray-900 to-gray-950 text-white">
      {/* Header */}
      <Header />

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
          {/* Image Section */}
          <div className="flex items-center justify-center">
            <div className="w-full aspect-square bg-gradient-to-br from-gray-800 to-gray-900 rounded-2xl overflow-hidden border border-gray-700/50 relative shadow-2xl">
              {card.image ? (
                <Image
                  src={urlFor(card.image).url()}
                  alt={card.title}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 600px"
                  className="object-cover"
                  priority
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center text-gray-500">
                  <div className="text-6xl mb-4">🎴</div>
                  <p>No image available</p>
                </div>
              )}
            </div>
          </div>

          {/* Details Section */}
          <div className="flex flex-col justify-start">
            {/* Category */}
            {card.category && (
              <div className="mb-6">
                <p className="text-blue-400 text-sm uppercase tracking-widest font-bold">
                  {card.category.title}
                </p>
              </div>
            )}

            {/* Title */}
            <h1 className="text-5xl md:text-6xl font-black text-white mb-8 leading-tight">
              {card.title}
            </h1>

            {/* Category & Grading Badge */}
            <div className="flex gap-3 mb-8 flex-wrap items-center">
              {card.category && (
                <div className="px-4 py-2 bg-indigo-600/20 text-indigo-300 rounded-lg border border-indigo-500/50 font-semibold capitalize">
                  {card.category === 'mtg' ? 'Magic: The Gathering' :
                   card.category === 'yugioh' ? 'Yu-Gi-Oh!' :
                   card.category.charAt(0).toUpperCase() + card.category.slice(1)}
                </div>
              )}
              {card.gradingSystem && card.gradingSystem !== 'none' && (
                <div className={`px-4 py-2 rounded-lg border font-semibold flex items-center gap-2 ${
                  card.gradingSystem === 'psa' ? 'bg-yellow-600/20 text-yellow-300 border-yellow-500/50' :
                  card.gradingSystem === 'bgs' ? 'bg-red-600/20 text-red-300 border-red-500/50' :
                  card.gradingSystem === 'sgc' ? 'bg-cyan-600/20 text-cyan-300 border-cyan-500/50' :
                  'bg-orange-600/20 text-orange-300 border-orange-500/50'
                }`}>
                  {card.gradingSystem?.toUpperCase()}
                  {card.grade && <span className="text-xl font-black">{card.grade}/10</span>}
                </div>
              )}
            </div>

            {/* Price */}
            <div className="mb-10">
              <p className="text-gray-400 text-sm uppercase tracking-wider font-bold mb-3">Current Price</p>
              <div className="flex items-baseline gap-3">
                <p className="text-6xl font-black text-blue-400">
                  ${card.price.toFixed(2)}
                </p>
                <p className="text-lg text-gray-500">USD</p>
              </div>
            </div>

            {/* Stock Status */}
            <div className="mb-10">
              <p className={`text-lg font-bold flex items-center gap-2 ${isInStock ? 'text-green-400' : 'text-red-400'}`}>
                <span className={`w-3 h-3 rounded-full ${isInStock ? 'bg-green-400' : 'bg-red-400'}`}></span>
                {isInStock ? `${card.quantity} in stock` : 'Out of stock'}
              </p>
            </div>

            {/* Condition & Rarity Card */}
            <div className="mb-10 grid grid-cols-2 gap-4">
              {card.condition && (
                <div className={`p-4 rounded-xl border ${conditionColor} bg-opacity-50`}>
                  <p className="text-gray-400 text-xs uppercase tracking-wider font-bold mb-2">Condition</p>
                  <p className="text-white font-bold capitalize text-lg">
                    {card.condition.replace(/_/g, " ")}
                  </p>
                </div>
              )}
              {card.rarity && (
                <div className="p-4 rounded-xl border bg-purple-900/20 text-purple-300 border-purple-700/50">
                  <p className="text-gray-400 text-xs uppercase tracking-wider font-bold mb-2">Rarity</p>
                  <p className="text-white font-bold capitalize text-lg">
                    {card.rarity}
                  </p>
                </div>
              )}
            </div>

            {/* Subgrades (BGS/SGC) */}
            {card.gradeSubgrades && (card.gradeSubgrades.centering || card.gradeSubgrades.corners || card.gradeSubgrades.edges || card.gradeSubgrades.surface) && (
              <div className="mb-10 bg-gradient-to-br from-gray-800 to-gray-900 rounded-xl p-6 border border-gray-700/50">
                <p className="text-gray-400 text-xs uppercase tracking-wider font-bold mb-4">Subgrades</p>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {card.gradeSubgrades.centering && (
                    <div className="text-center">
                      <p className="text-gray-400 text-xs mb-1">Centering</p>
                      <p className="text-2xl font-bold text-white">{card.gradeSubgrades.centering}</p>
                    </div>
                  )}
                  {card.gradeSubgrades.corners && (
                    <div className="text-center">
                      <p className="text-gray-400 text-xs mb-1">Corners</p>
                      <p className="text-2xl font-bold text-white">{card.gradeSubgrades.corners}</p>
                    </div>
                  )}
                  {card.gradeSubgrades.edges && (
                    <div className="text-center">
                      <p className="text-gray-400 text-xs mb-1">Edges</p>
                      <p className="text-2xl font-bold text-white">{card.gradeSubgrades.edges}</p>
                    </div>
                  )}
                  {card.gradeSubgrades.surface && (
                    <div className="text-center">
                      <p className="text-gray-400 text-xs mb-1">Surface</p>
                      <p className="text-2xl font-bold text-white">{card.gradeSubgrades.surface}</p>
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* Set Info */}
            {(card.setName || card.cardNumber) && (
              <div className="mb-10 bg-gradient-to-br from-gray-800 to-gray-900 rounded-xl p-6 border border-gray-700/50">
                {card.setName && (
                  <div className="mb-4">
                    <p className="text-gray-400 text-xs uppercase tracking-wider font-bold mb-2">Set Name</p>
                    <p className="text-white font-semibold text-lg">{card.setName}</p>
                  </div>
                )}
                {card.cardNumber && (
                  <div>
                    <p className="text-gray-400 text-xs uppercase tracking-wider font-bold mb-2">Card Number</p>
                    <p className="text-white font-semibold text-lg">{card.cardNumber}</p>
                  </div>
                )}
              </div>
            )}

            {/* Add to Cart Button */}
            <AddToCartButton
              card={{
                _id: card._id,
                title: card.title,
                price: card.price,
                image: card.image,
                slug: card.slug.current,
              }}
              isInStock={isInStock}
            />

            {/* Description */}
            {card.description && (
              <div className="border-t border-gray-700/50 pt-10">
                <h2 className="text-2xl font-black text-white mb-6">About this card</h2>
                <p className="text-gray-300 leading-relaxed text-lg">
                  {card.description}
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Related Cards Section */}
        <div className="mt-24 pt-12 border-t border-gray-700/50">
          <h3 className="text-3xl font-black text-white mb-8">Other Cards</h3>
          <p className="text-gray-400 mb-4">Browse more premium trading cards in our collection.</p>
          <Link href="/" className="inline-block px-6 py-3 bg-blue-600 hover:bg-blue-700 rounded-lg font-bold transition-all duration-200">
            View All Cards
          </Link>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-gray-800/50 bg-gray-900/50 backdrop-blur-md mt-24">
        <div className="max-w-7xl mx-auto px-6 py-12">
          <p className="text-gray-500 text-sm text-center">© 2026 Cardsies. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}

