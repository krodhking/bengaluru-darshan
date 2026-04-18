import Link from 'next/link';
import { ArrowLeft, User, Calendar } from 'lucide-react';
import type { Blog } from '@/lib/types';

const blogs: Record<string, Blog> = {
  'must-visit-places': {
    id: '1', title: '10 Must-Visit Places in Bangalore', slug: 'must-visit-places', author: 'Priya Sharma', published: true, created_at: '2025-03-15', image_url: null,
    excerpt: 'Discover the top attractions in Bangalore.',
    content: `Bangalore, the Garden City of India, is a vibrant metropolis that seamlessly blends its rich heritage with modern innovation. Whether you're a history buff, nature lover, or food enthusiast, this city has something for everyone.

**1. Lalbagh Botanical Garden**
Spread across 240 acres, Lalbagh is a horticultural paradise commissioned by Hyder Ali in 1760. The iconic Glass House, modeled after London's Crystal Palace, hosts spectacular flower shows twice a year. The garden is home to over 1,800 species of plants, including a 3,000-year-old fossilized tree.

**2. Bangalore Palace**
This magnificent Tudor-style palace was built in 1887 and is reminiscent of England's Windsor Castle. The interiors feature elegant woodcarvings, floral motifs, and paintings from the Mysore royal family's collection. The sprawling grounds now host major concerts and cultural events.

**3. Cubbon Park**
Established in 1870, this 300-acre green lung in the heart of the city is perfect for morning jogs, leisurely walks, or simply unwinding under the canopy of ancient trees. The park houses the State Library, Government Museum, and the stunning Attara Kacheri building.

**4. ISKCON Temple**
Perched atop Hare Krishna Hill, this architectural marvel is one of the largest ISKCON temples in the world. The evening aarti ceremony, with its devotional music and illuminated surroundings, is a truly mesmerizing experience.

**5. Bull Temple**
Located in Basavanagudi, this 16th-century temple houses one of the world's largest Nandi monoliths, carved from a single granite boulder. The annual Kadalekai Parishe (groundnut fair) held here is a unique cultural experience.

**6. Tipu Sultan's Summer Palace**
Known as "Rash-e-Jannat" (Envy of Heaven), this teak palace showcases exquisite Indo-Islamic architecture with intricately carved pillars and painted walls depicting historical scenes.

**7. Ulsoor Lake**
This serene 50-acre lake offers boating facilities and peaceful walking paths. The surrounding promenade is popular with joggers and families looking for a quiet escape from the city's hustle.

**8. KR Market**
One of Bangalore's oldest markets, KR Market is a sensory explosion of colors and fragrances. The flower market section, with mountains of marigolds and jasmine, is particularly stunning in the early morning hours.

**9. Nandi Hills**
Just 60 km from the city, Nandi Hills is the perfect sunrise spot. The hilltop offers breathtaking views of the surrounding countryside, ancient temples, and Tipu Sultan's summer retreat.

**10. Vidhana Soudha**
This imposing granite building serves as the seat of Karnataka's state legislature. Its Neo-Dravidian architecture, illuminated beautifully at night, is one of Bangalore's most photographed landmarks.`,
  },
  'food-guide': {
    id: '2', title: 'The Ultimate Bangalore Food Guide', slug: 'food-guide', author: 'Rahul Menon', published: true, created_at: '2025-03-20', image_url: null,
    excerpt: 'A foodie\'s complete handbook to Bangalore.',
    content: `Bangalore's food scene is as diverse as its population. From legendary South Indian breakfast joints to trendy craft breweries, the city offers a culinary journey like no other.

**Iconic Breakfast Spots**
Start your day at Vidyarthi Bhavan in Basavanagudi, where the crispy butter dosa has been a legend since 1943. For a more elaborate spread, head to Mavalli Tiffin Rooms (MTR) for their famous rava idli and filter coffee. The queues are long, but every bite is worth the wait.

**Street Food Paradise**
VV Puram Food Street comes alive in the evenings with stalls serving everything from churmuri and pani puri to innovative fusion snacks. Don't miss the iconic Congress Kadlekai (spiced peanuts) and the piping hot akki roti with chutney.

**South Indian Thali Experience**
For an authentic South Indian thali, Nagarjuna on Residency Road serves fiery Andhra meals on banana leaves. The combination of spicy curries, tangy rasam, and cool buttermilk is an unforgettable experience.

**Craft Beer Capital**
Bangalore is India's craft beer capital. Toit in Indiranagar is the pioneer, offering a rotating selection of house-brewed beers paired with excellent pub grub. Windmills Craftworks and Arbor Brewing Company are other must-visits for beer enthusiasts.

**Fine Dining**
For a special evening, Karavalli at The Gateway Hotel serves exquisite coastal Karnataka cuisine in a beautiful courtyard setting. The Ragi Mudde and Neer Dosa here are exceptional.

**Late Night Eats**
Empire Restaurant, with outlets across the city, is the go-to for late-night biryani and kebabs. Their mutton biryani, served past midnight, has fueled countless late-night coding sessions in India's tech capital.`,
  },
  'weekend-getaways': {
    id: '3', title: 'Best Weekend Getaways from Bangalore', slug: 'weekend-getaways', author: 'Ananya Rao', published: true, created_at: '2025-04-01', image_url: null,
    excerpt: 'Escape the city with these stunning destinations.',
    content: `Living in Bangalore means you're never far from a stunning weekend escape. Here are the best getaways within driving distance of the city.

**Coorg (Kodagu) — 250 km**
Known as the Scotland of India, Coorg is a coffee lover's paradise. Misty hills, sprawling coffee plantations, and the thundering Abbey Falls make this a perennial favorite. Stay at a homestay amidst coffee estates for the most authentic experience.

**Chikmagalur — 245 km**
Home to India's first coffee plantations, Chikmagalur offers stunning mountain trails, the majestic Mullayanagiri peak, and serene temple towns. The drive through the Western Ghats is an experience in itself.

**Nandi Hills — 60 km**
The closest escape from Bangalore, Nandi Hills is famous for its breathtaking sunrise views. Start early to beat the crowds and enjoy the misty morning atmosphere at the hilltop. The ancient Yoga Nandeeshwara Temple adds a spiritual touch to the visit.

**Mysore — 150 km**
The City of Palaces is a treasure trove of heritage. The illuminated Mysore Palace, the bustling Devaraja Market, and the panoramic views from Chamundi Hills make this a perfect weekend destination. Don't miss the Mysore Pak from Guru Sweets.

**Hampi — 340 km**
A UNESCO World Heritage Site, Hampi's boulder-strewn landscape dotted with ancient Vijayanagara ruins is surreal. Rent a bicycle and explore the temples, royal enclosures, and riverside ruins at your own pace.

**Sakleshpur — 220 km**
A hidden gem in the Western Ghats, Sakleshpur offers lush green landscapes, pepper and coffee plantations, and the famous Bisle Ghat viewpoint. The Manjarabad Fort, shaped like a star, offers panoramic views of the surrounding hills.`,
  },
  'bangalore-history': {
    id: '4', title: 'A Walk Through Bangalore\'s History', slug: 'bangalore-history', author: 'Vikram Das', published: true, created_at: '2025-04-10', image_url: null,
    excerpt: 'Trace the city\'s fascinating journey through centuries.',
    content: `Bangalore's history stretches back over a thousand years, from a small settlement to India's Silicon Valley. Let's trace this fascinating journey.

**The Founding Legend**
According to popular legend, the city gets its name from "Benda Kaal Ooru" (Town of Boiled Beans). King Veera Ballala II of the Hoysala dynasty, lost in the forest during a hunt, was offered boiled beans by a kind old woman. Grateful, he named the settlement after this act of hospitality.

**Kempe Gowda's Vision (1537)**
The modern city was founded by Kempe Gowda I, a feudal lord under the Vijayanagara Empire. He built a mud fort and established the city's boundaries with four watchtowers, which still stand today. His vision of a well-planned city with distinct areas for commerce, residence, and worship laid the foundation for modern Bangalore.

**The Tipu Sultan Era (1761-1799)**
Hyder Ali and his son Tipu Sultan transformed Bangalore into a strategic military base. Hyder Ali commissioned the famous Lalbagh Botanical Garden, while Tipu Sultan built the Summer Palace and introduced sericulture and rocket technology to the region.

**British Cantonment (1809-1947)**
After Tipu Sultan's defeat, the British established a cantonment in Bangalore. They introduced wide tree-lined avenues, parks, and colonial architecture that still defines parts of the city. The pleasant climate made it a favorite retreat for British officers.

**The Garden City**
In the early 20th century, Bangalore earned its "Garden City" moniker thanks to its numerous parks, tree-lined streets, and pleasant weather. The city became known for its public sector industries, including Hindustan Aeronautics Limited and Indian Space Research Organisation.

**Silicon Valley of India**
The IT revolution of the 1990s transformed Bangalore into a global technology hub. Companies like Infosys, Wipro, and countless startups turned the city into India's innovation capital. Today, Bangalore is a dynamic metropolis where centuries-old temples stand alongside gleaming tech parks, embodying India's unique blend of tradition and modernity.`,
  },
};

const bgColors: Record<string, string> = {
  'must-visit-places': 'bg-rose-200',
  'food-guide': 'bg-amber-200',
  'weekend-getaways': 'bg-teal-200',
  'bangalore-history': 'bg-indigo-200',
};

export default async function BlogDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = blogs[slug];

  if (!post) {
    return (
      <main className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">Post not found</h1>
          <Link href="/blog" className="text-[#e85d04] hover:underline">← Back to Blog</Link>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen">
      <div className={`h-64 ${bgColors[slug] || 'bg-gray-200'} flex items-center justify-center`}>
        <span className="text-6xl opacity-30">✍️</span>
      </div>

      <article className="max-w-3xl mx-auto px-4 py-8">
        <Link href="/blog" className="inline-flex items-center gap-1 text-[#e85d04] hover:underline mb-6">
          <ArrowLeft className="w-4 h-4" /> Back to Blog
        </Link>

        <h1 className="text-3xl font-bold mb-4">{post.title}</h1>

        <div className="flex items-center gap-4 text-sm text-gray-500 mb-8">
          <span className="flex items-center gap-1"><User className="w-4 h-4" />{post.author}</span>
          <span className="flex items-center gap-1"><Calendar className="w-4 h-4" />{new Date(post.created_at).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })}</span>
        </div>

        <div className="prose prose-gray max-w-none">
          {post.content?.split('\n\n').map((para, i) => {
            if (para.startsWith('**') && para.includes('**\n')) {
              const [heading, ...rest] = para.split('\n');
              return (
                <div key={i} className="mb-6">
                  <h2 className="text-xl font-bold mb-2">{heading.replace(/\*\*/g, '')}</h2>
                  <p className="text-gray-700 leading-relaxed">{rest.join(' ')}</p>
                </div>
              );
            }
            return <p key={i} className="text-gray-700 leading-relaxed mb-4">{para.replace(/\*\*/g, '')}</p>;
          })}
        </div>
      </article>
    </main>
  );
}
