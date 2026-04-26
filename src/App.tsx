/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Menu, 
  X, 
  ChevronRight, 
  ArrowRight, 
  Box, 
  History, 
  Database, 
  Verified, 
  Brush, 
  Sparkles,
  Search,
  Scan,
  ShieldCheck,
  LayoutGrid,
  Library
} from 'lucide-react';

const IMAGES = {
  hero: "https://lh3.googleusercontent.com/aida-public/AB6AXuCdB03-1Z5APhFKVxkO_C6yqdOkoItCgnvKUH1xlmSKXmnritEiggQ-if41_GzHanKvEPJkIeAHfvbzgwxyRoOC2NLhsLan8gv5Ac40xooEDUFhxdF2pT_9swlwx_0mRYZI70Rky2gOfSr3vbteITCoQm9JHkP1D9hB6xOxTG-tQIepp0Su2ILZ9AQ7sIvgOp-3AZfOTNMTIz5fs-IVUCdwk6MaAGXC1VLDjdX4s6-zps_N09uwXkjz_oKu0kq_gD1OipctusmjS3Q",
  vase: "https://lh3.googleusercontent.com/aida-public/AB6AXuBBNtvDZT8SmxC0OwjRY3520FQE2XvuQReSZ9xtv3j4T-jH42D0OxM-dQT75LLwcYtSuVnJZIqEcWcOQpKGOJj5PSMXkJLnsoP57WkHaqIja-foJCeXerKK-Nz9WL8XDuxi35y-WzGwWbjUhTZF5peqzxIVTsKgY2HKSXkk6bQS6pX_MpMiuGKQFrT-QkAvx1T4rjWt1Uf31AHU6xkxh2Yb5a9w9Z8MUcGMdCgAVuvJ4gsKUEuh8O3s_m2g_QpgW4lcZow0-nREZG0",
  silk: "https://lh3.googleusercontent.com/aida-public/AB6AXuD5o1BXOnkUiHalXUTmnobqwaoJ9wwbLibqf3zoig-38AB3FDJ2DzbEDTf1gFeQEU1UxCSCrsamZV0xqbNK-RNb4UkzJYhfPe2K6nQeRGjpNqLfMN7dSPJ_By7YhsT4bDjEnWZ4ytYkCG0LcGJRVEz9beV4twl6HRneYhTcrSVy93YAFm5JSxYGvCRHL749cz0H6tVRh5h9jNzdrzyrUrfREB49oRAlcfkSKlFC8QfQ2I3C1GyzMRABk2RwzMldwTmOZzSpjPi2RIU",
  jade: "https://lh3.googleusercontent.com/aida-public/AB6AXuCS9piotHy15VngVN-MPFG8KvnmNM3e6gOxO3E0iq4oEqFZB6aaJZu6MaPraNQwHKyNkjEQydHxw4pIkimNyvhXfT6MAXWNP2sEkjno3DQJX0iSarpRS-fHsciqA-y2YLQMVc74RP7fgOGkcLWYiVbWkPaFwVosmKUIjCWgQvFKs65zEXbg6Zi4hBDFRLY33goq06vVRwgqbaM2Mk9-HnwgOJTEGke7s3PEcmvk15APsVsmK4B9aYeICSDlZhQKsg-YonlYlc69GgY",
  bell: "https://lh3.googleusercontent.com/aida-public/AB6AXuDXVkMX7IkIyxeuIpN4F-AzyXy6QHjrQVv_MFM2uLqh_NUtBYPE9EKEXk22MRnynvOU6kz8Q44k-8nNDOL8DI18j2eMYCyS8xSJYIiUXcPTFrNsftDDv3glNXGh1uUBP14RhpUiLiLsyvmYBKXbgpbaPj1HRlH87YONLSBhtuPqVHLV0gFEF5Izj9WfhwFKGFztdar7r2e-iZmB8T5ywH5LR7qMI3LDceYE-0DpvhewibkrFJLCN8CyGv4DGuc3wvG-DJbN8R4A1Z0",
  scroll: "https://lh3.googleusercontent.com/aida-public/AB6AXuDSd5YQNFioclpWLGxLfIrH7JppbceJ9npRawMoNvbMc-DQYTnnDQ4KFWK2x2oiQOmeZ2NKD9IZ2bf3h2iAtna7ad4_i5QHJWN0jkoYNUboQliqDAbY7FJnLLKnvIbN7_yTbI2xwIgnFfXQhMQl0jqlmg1jos9TWrCi7hXNwCKqw70nVvjMbRDvjOGfJa5oajS-GjOxGzp6vJC8n-lanV0sX7C8FfuPulnfRUG_F1ONN96LRikV2s1fMfKdps-xERxlPPBsWfZADUc",
  wireframe: "https://lh3.googleusercontent.com/aida-public/AB6AXuDfwYk_5NDUT8CeVgb9MN9hCcmRuLqHrHK0UR_Cy2STpqnDxioCvZZzdE7sqmAlf3eTiyOFoWe2u8ucn34xTXwWU1kIQLSMhlYba3H-KPngjsw6DoVngsVFOn6HMVemHdgZOMMVrifNh3w8MozhHDugvWvuF3o4e-kVhr4ymK0AsC49yL7W-VnKoDzfTKlYQzWynUK9yCCWjQj7OpUiEQOqL_IrSpvV5792rtCEVi_c82zdvzP5zsYA14m8OXAmhOmO5dQz0YaLqKA"
};

export default function App() {
  const [scrolled, setScrolled] = useState(false);
  const [activeFilter, setActiveFilter] = useState('全部作品');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const filters = ['全部作品', '陶瓷艺术', '漆器工艺', '丝绸织造', '金属锻造'];

  return (
    <div className="min-h-screen bg-background font-sans overflow-x-hidden selection:bg-primary/20 selection:text-primary">
      {/* Navigation */}
      <nav className={`fixed top-0 w-full z-50 transition-all duration-500 border-b ${scrolled ? 'bg-background/90 backdrop-blur-2xl border-white/10 h-16 shadow-2xl' : 'bg-transparent border-transparent h-20'}`}>
        <div className="flex justify-between items-center h-full px-6 md:px-12 max-w-[1920px] mx-auto">
          <div className="text-lg font-serif tracking-[0.3em] text-white uppercase cursor-pointer">
            Aethelgard
          </div>
          
          <div className="hidden md:flex items-center gap-10">
            {['产品展示', '个性定制', '历史档案'].map((item) => (
              <a 
                key={item}
                href="#" 
                className={`text-[11px] uppercase tracking-[0.2em] transition-all duration-300 hover:text-white active:scale-95 ${item === '产品展示' ? 'text-white border-b border-primary/40' : 'text-white/40'}`}
              >
                {item}
              </a>
            ))}
          </div>

          <div className="flex items-center gap-6">
            <button className="gold-liquid-gradient text-black px-6 py-2 rounded-full text-[10px] uppercase font-bold tracking-widest cursor-pointer active:scale-95 transition-all shadow-lg hover:shadow-primary/20">
              连接收藏库
            </button>
            <div className="md:hidden text-white cursor-pointer">
              <Menu size={20} />
            </div>
          </div>
        </div>
      </nav>

      <main>
        {/* Hero Section */}
        <section className="relative h-[90vh] min-h-[700px] w-full overflow-hidden">
          <div className="absolute inset-0 z-0">
            <motion.img 
              initial={{ scale: 1.1, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 1.5, ease: "easeOut" }}
              className="w-full h-full object-cover" 
              src={IMAGES.hero} 
              alt="Lacquerware Hero" 
            />
            <div className="absolute inset-0 bg-gradient-to-r from-background via-background/40 to-transparent"></div>
            <div className="absolute bottom-0 w-full h-96 text-vignette"></div>
          </div>

          <div className="relative z-10 h-full flex flex-col justify-end px-6 md:px-12 pb-32 max-w-[1440px] mx-auto">
            <motion.div 
              initial={{ y: 50, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.5, duration: 0.8 }}
              className="max-w-3xl space-y-10"
            >
              <div className="label-caps !text-primary !tracking-[0.5em] font-semibold">
                Private Collection
              </div>
              <h1 className="text-[60px] md:text-[100px] font-serif font-light leading-[0.9] text-white italic -ml-1">
                The Art of <br/>Living Well
              </h1>
              <p className="text-sm md:text-base text-white/50 max-w-md leading-relaxed font-light">
                Digitally resurrecting the peak craftsmanship of the Ming dynasty. Each layer of lacquer and brush stroke is captured with micro-precision.
              </p>
              <div className="flex flex-wrap gap-6 pt-2">
                <button className="gold-liquid-gradient text-black px-10 py-4 rounded-full text-xs font-bold uppercase tracking-widest cursor-pointer active:scale-95 transition-all shadow-xl">
                  Explore 3D Model
                </button>
                <button className="liquid-glass border-white/5 text-white/80 px-10 py-4 rounded-full text-xs font-bold uppercase tracking-widest hover:bg-white/5 transition-all active:scale-95">
                  Archives
                </button>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Craft Gallery Section */}
        <section className="px-6 md:px-12 py-40 max-w-[1440px] mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-end mb-24 gap-8">
            <div className="space-y-4">
              <div className="label-caps">Craft Mastery</div>
              <h2 className="text-4xl md:text-5xl font-serif italic font-light text-white">Curations</h2>
            </div>
            <div className="flex gap-4 overflow-x-auto pb-4 no-scrollbar w-full md:w-auto">
              {filters.map((filter) => (
                <button 
                  key={filter}
                  onClick={() => setActiveFilter(filter)}
                  className={`whitespace-nowrap px-8 py-2 rounded-full text-[10px] uppercase tracking-widest transition-all duration-300 font-bold ${activeFilter === filter ? 'liquid-glass-active text-primary' : 'liquid-glass text-white/30 hover:text-white/60'}`}
                >
                  {filter}
                </button>
              ))}
            </div>
          </div>

          <motion.div 
            layout
            className="grid grid-cols-1 md:grid-cols-12 gap-10"
          >
            {/* Large Card: Vase */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="md:col-span-8 group relative aspect-video overflow-hidden rounded-[32px] theme-border bg-white/[0.02]"
            >
              <img 
                className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105 opacity-60" 
                src={IMAGES.vase} 
                alt="Blue and White Vase" 
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent"></div>
              <div className="absolute bottom-0 left-0 p-12 space-y-3">
                <span className="label-caps !text-primary">Yuan Dynasty · Porcelain</span>
                <h3 className="text-3xl font-serif italic text-white">Imperial Dragon Jar</h3>
                <p className="font-mono text-[10px] uppercase tracking-tighter text-white/40">Digital Twin: 99.9% | AG-SCAN-01</p>
              </div>
              <div className="absolute top-12 right-12 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="bg-white/10 backdrop-blur-md p-4 rounded-full border border-white/20 text-white">
                  <Scan size={18} />
                </div>
              </div>
            </motion.div>

            {/* Side Card: Silk */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="md:col-span-4 group relative overflow-hidden rounded-[32px] theme-border bg-white/[0.02]"
            >
              <img 
                className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105 opacity-60" 
                src={IMAGES.silk} 
                alt="Golden Silk" 
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent"></div>
              <div className="absolute bottom-0 left-0 p-12 space-y-3">
                <span className="label-caps !text-primary">Qing Dynasty · Silk</span>
                <h3 className="text-3xl font-serif italic text-white">Gold Emperor Robe</h3>
              </div>
            </motion.div>

            {/* Small Grid Cards */}
            {[
              { img: IMAGES.jade, title: 'Mountain Landscape', meta: 'JADE' },
              { img: IMAGES.bell, title: 'Bronze Totem', meta: 'BRONZE' },
              { img: IMAGES.scroll, title: 'Ink Wash Scroll', meta: 'INK' }
            ].map((item, index) => (
              <motion.div 
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 * index }}
                className="md:col-span-4 group relative aspect-square overflow-hidden rounded-[32px] theme-border bg-white/[0.02]"
              >
                <img className="w-full h-full object-cover opacity-60 transition-all duration-700 group-hover:scale-110" src={item.img} alt={item.title} />
                <div className="absolute inset-0 bg-background/40 p-10 flex flex-col justify-end">
                   <span className="label-caps !text-primary !tracking-[0.4em] mb-2">{item.meta}</span>
                   <h3 className="text-2xl font-serif italic text-white">{item.title}</h3>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </section>

        {/* Technical Insight Section */}
        <section className="bg-surface py-48 relative overflow-hidden border-y border-white/5">
          <div className="absolute top-1/2 left-1/4 w-[600px] h-[600px] bg-primary/5 rounded-full blur-[150px] -translate-y-1/2"></div>
          
          <div className="px-6 md:px-12 max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-32 items-center relative z-10">
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative p-12 border border-white/10 rounded-[48px]"
            >
              <div className="rounded-[32px] overflow-hidden group shadow-2xl bg-black">
                <img 
                  className="w-full h-full object-cover opacity-70 transition-transform duration-1000 group-hover:scale-[1.02]" 
                  src={IMAGES.wireframe} 
                  alt="3D Wireframe View" 
                />
                
                {/* HUD Elements */}
                <div className="absolute top-16 right-16 flex flex-col gap-4">
                  <div className="bg-white/5 backdrop-blur-xl px-5 py-2 rounded-full border border-white/10 flex items-center gap-3">
                    <Box size={14} className="text-primary" />
                    <span className="label-caps !text-white text-[9px]">8K VIZ</span>
                  </div>
                  <div className="bg-white/5 backdrop-blur-xl px-5 py-2 rounded-full border border-white/10 flex items-center gap-3">
                    <Database size={14} className="text-primary" />
                    <span className="label-caps !text-white text-[9px]">BLOCKCHAIN</span>
                  </div>
                </div>
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="space-y-16"
            >
              <div className="space-y-8">
                <div className="label-caps">Technical Precision</div>
                <h2 className="text-4xl md:text-6xl font-serif font-light text-white leading-tight">Digital DNA</h2>
                <p className="text-base text-white/50 leading-relaxed font-light max-w-lg">
                  Preserving the structural integrity of civilizations. Every relic undergoes industrial-grade spectral capture and 0.02mm reconstruction.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-x-12 gap-y-12">
                {[
                  { label: 'Precision', val: '0.02 mm' },
                  { label: 'Bit Depth', val: '32-BIT HDR' },
                  { label: 'Archives', val: '1.2 TB+' },
                  { label: 'Restoration', val: 'Neural Engine' }
                ].map((stat) => (
                  <div key={stat.label} className="space-y-3">
                    <span className="label-caps">{stat.label}</span>
                    <h4 className="text-2xl font-serif italic text-white">{stat.val}</h4>
                  </div>
                ))}
              </div>

              <motion.button 
                whileHover={{ x: 10 }}
                className="flex items-center gap-4 text-primary text-[11px] uppercase tracking-[0.3em] font-bold group"
              >
                White Paper
                <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
              </motion.button>
            </motion.div>
          </div>
        </section>

        {/* Services Section */}
        <section className="px-6 md:px-12 py-48 max-w-[1440px] mx-auto text-center space-y-32">
          <div className="max-w-2xl mx-auto space-y-6">
            <div className="label-caps !text-primary">Concierge</div>
            <h2 className="text-4xl md:text-6xl font-serif font-light text-white">Elite Management</h2>
            <p className="text-white/40 text-sm font-light">One-stop digital solutions for museums, private collectors, and research institutions.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[
              { icon: Library, title: 'Library', desc: 'Automated archiving with multi-tier access control and version tracking.' },
              { icon: ShieldCheck, title: 'Provenance', desc: 'Secure blockchain protocols providing immutable identification records.' },
              { icon: Brush, title: 'Research', desc: 'Interactive annotation tools empowering global academic collaboration.' }
            ].map((service, idx) => (
              <motion.div 
                key={service.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="p-12 rounded-[40px] space-y-10 text-left group theme-border bg-white/[0.01] hover:bg-white/[0.03] transition-all duration-700"
              >
                <div className="w-12 h-12 rounded-full flex items-center justify-center text-primary border border-primary/20 group-hover:scale-110 transition-transform">
                  <service.icon size={24} />
                </div>
                <div className="space-y-4">
                  <h3 className="text-2xl font-serif italic text-white">{service.title}</h3>
                  <p className="text-white/40 text-sm leading-relaxed font-light">{service.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </section>
      </main>

      {/* FAB - AI Support */}
      <motion.button 
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        className="fixed bottom-12 right-6 md:right-12 w-16 h-16 rounded-full gold-liquid-gradient shadow-[0_0_60px_rgba(212,175,55,0.3)] flex items-center justify-center text-black z-50 cursor-pointer"
      >
        <div className="flex items-center justify-center relative">
          <div className="absolute w-full h-full animate-ping bg-white/20 rounded-full"></div>
          <Sparkles size={24} />
        </div>
      </motion.button>

      {/* Footer */}
      <footer className="border-t border-white/10 w-full py-12 px-6 md:px-12 bg-background">
        <div className="max-w-[1920px] mx-auto space-y-12">
          <div className="flex flex-col md:flex-row justify-between items-center gap-12">
            <div className="text-lg font-serif tracking-[0.3em] text-white/90 uppercase">
              Aethelgard
            </div>
            
            <div className="flex flex-wrap justify-center gap-x-12 gap-y-6">
              {['Privacy', 'Ethics', 'Provenance', 'Institutional'].map((link) => (
                <a key={link} href="#" className="label-caps font-mono !text-[9px] hover:text-white transition-colors duration-300">
                  {link}
                </a>
              ))}
            </div>

            <div className="label-caps font-sans !text-[9px] text-center md:text-right">
              © 2024 Aethelgard Management. Guardian of Heritage.
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
