/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { 
  ShoppingBag, 
  Instagram, 
  MessageCircle, 
  Facebook, 
  Shield, 
  Target, 
  Truck, 
  Award,
  ArrowRight,
  ExternalLink,
  ChevronRight
} from "lucide-react";

const Marketplaces = [
  { name: "Shopee", url: "#", color: "bg-[#EE4D2D]" },
  { name: "Mercado Livre", url: "#", color: "bg-[#FFF159] text-black" },
  { name: "Amazon", url: "#", color: "bg-[#FF9900] text-black" }
];

const Socials = [
  { name: "Instagram", icon: <Instagram className="w-5 h-5" />, url: "#", color: "bg-gradient-to-tr from-[#f9ce34] via-[#ee2a7b] to-[#6228d7]" },
  { name: "WhatsApp", icon: <MessageCircle className="w-5 h-5" />, url: "#", color: "bg-[#25D366]" },
  { name: "TikTok", icon: <Target className="w-5 h-5" />, url: "#", color: "bg-[#000000] border border-white/20" },
  { name: "Facebook", icon: <Facebook className="w-5 h-5" />, url: "#", color: "bg-[#1877F2]" }
];

const Products = [
  {
    title: "Colete Tático Operator",
    price: "R$ 459,00",
    image: "https://images.unsplash.com/photo-1595121685434-d03edac7290c?q=80&w=800&auto=format&fit=crop",
    shopee: "#"
  },
  {
    title: "Bota Militar UltraDuty",
    price: "R$ 389,00",
    image: "https://images.unsplash.com/photo-1582234372722-50d7ccc30ebd?w=800&auto=format&fit=crop",
    amazon: "#"
  },
  {
    title: "Jaqueta de Campo Elite",
    price: "R$ 299,00",
    image: "https://images.unsplash.com/photo-1542332213-9b5a5a3fad35?w=800&auto=format&fit=crop",
    ml: "#"
  }
];

export default function App() {
  return (
    <div className="min-h-screen bg-tactical-black font-sans selection:bg-tactical-green overflow-x-hidden">
      {/* Background Graphic Elements */}
      <div className="fixed inset-0 tactical-dots pointer-events-none opacity-10" />
      <div className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 border-[40px] border-tactical-green w-[800px] h-[500px] opacity-10 pointer-events-none blur-sm" />

      {/* Navigation */}
      <nav className="relative z-50 border-b border-tactical-border/50 bg-tactical-black/80 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-8 h-24 flex items-center justify-between">
          <div className="flex flex-col leading-none">
            <span className="font-black text-3xl tracking-tighter uppercase text-tactical-green">Arsenal</span>
            <span className="font-black text-xl tracking-tighter uppercase text-white">Tático</span>
          </div>
          <div className="hidden lg:flex items-center gap-12 font-mono text-[10px] font-black uppercase tracking-[0.3em] text-zinc-500">
            <a href="#" className="hover:text-tactical-green transition-colors">Operações</a>
            <a href="#" className="hover:text-tactical-green transition-colors">Arsenal</a>
            <a href="#" className="hover:text-tactical-green transition-colors">Logística</a>
          </div>
          <button className="button-tactical-v2 border-tactical-green/50 text-tactical-green">
            Entrar na Base
          </button>
        </div>
      </nav>

      <main className="relative z-10">
        {/* Massive Hero Section */}
        <section className="relative min-h-[90vh] flex flex-col justify-center items-center px-8 border-b border-tactical-border/50">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <span className="inline-block font-mono text-xs font-black uppercase tracking-[0.5em] text-tactical-green mb-8">
              // Prontidão Máxima 2024 //
            </span>
            <h1 className="text-[clamp(3.5rem,12vw,120px)] font-black leading-[0.8] tracking-tighter uppercase mb-8">
              FORJADO NO<br />
              <span className="text-tactical-green text-glow">COMBATE</span>
            </h1>
            <p className="max-w-3xl mx-auto text-lg md:text-xl font-medium text-zinc-400 tracking-wide leading-relaxed">
              Equipamento tático de elite para ambientes hostis. Agora disponível nas maiores plataformas do continente.
            </p>
          </motion.div>

          {/* Marketplace Grid - NEW BOLD STYLE */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-1 w-full max-w-5xl bg-tactical-border/20 p-1">
            {Marketplaces.map((market) => (
              <a 
                key={market.name}
                href={market.url}
                className="group relative flex items-center justify-center h-28 bg-tactical-gray hover:bg-tactical-green transition-all duration-500"
              >
                <div className="text-center group-hover:scale-110 transition-transform duration-500">
                  <span className="block text-[9px] font-black uppercase tracking-[0.3em] opacity-40 mb-1 group-hover:text-white/70">Compre na</span>
                  <span className="text-3xl font-black uppercase tracking-tighter group-hover:text-white transition-colors">
                    {market.name}
                  </span>
                </div>
                <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity">
                  <ArrowRight className="w-4 h-4 text-white" />
                </div>
              </a>
            ))}
          </div>
        </section>

        {/* Featured Products: Retaining but restyling */}
        <section className="py-32 px-8">
          <div className="max-w-7xl mx-auto">
            <div className="flex items-center gap-6 mb-16">
              <h2 className="text-4xl font-black uppercase tracking-tighter">Missão <span className="text-tactical-green">Alpha</span></h2>
              <div className="flex-1 h-[2px] bg-tactical-green/20" />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
              {Products.map((product, i) => (
                <div key={i} className="group flex flex-col gap-6">
                  <div className="aspect-[3/4] overflow-hidden bg-tactical-gray border border-tactical-border/30 relative">
                    <img 
                      src={product.image} 
                      className="w-full h-full object-cover opacity-80 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700 grayscale hover:grayscale-0"
                      alt={product.title}
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute top-4 left-4 font-mono text-[10px] bg-tactical-green text-white px-2 py-1 font-bold">
                      ITEM_0{i+1}
                    </div>
                  </div>
                  <div>
                    <h3 className="text-2xl font-black uppercase tracking-tighter mb-2">{product.title}</h3>
                    <div className="flex items-end justify-between">
                      <span className="text-xl font-black text-tactical-green">{product.price}</span>
                      <button className="text-[10px] font-black uppercase tracking-widest text-zinc-500 hover:text-white transition-colors flex items-center gap-2">
                        Ver detalhes <ChevronRight className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Community Section from Theme */}
        <section className="bg-tactical-gray py-32 border-y border-tactical-border/50">
          <div className="max-w-4xl mx-auto px-8 text-center">
            <h2 className="text-6xl md:text-8xl font-black uppercase tracking-tighter mb-12">
              SIGA AS <span className="text-tactical-green">OPERAÇÕES</span>
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {Socials.map((social) => (
                <a 
                  key={social.name}
                  href={social.url}
                  className="flex flex-col items-center gap-4 py-8 border border-tactical-border hover:border-tactical-green transition-colors group"
                >
                  <div className="text-zinc-500 group-hover:text-tactical-green group-hover:scale-110 transition-all">
                    {social.icon}
                  </div>
                  <span className="font-mono text-[9px] font-black uppercase tracking-[0.3em] text-zinc-600 group-hover:text-white">
                    {social.name}
                  </span>
                </a>
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="p-12 md:p-24 bg-tactical-black relative z-10">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-start md:items-end gap-16">
          <div className="max-w-md">
            <div className="flex flex-col mb-8">
              <span className="font-black text-5xl tracking-tighter uppercase text-tactical-green">Arsenal</span>
              <span className="font-black text-3xl tracking-tighter uppercase text-white">Tático</span>
            </div>
            <p className="text-zinc-600 font-medium leading-relaxed">
              Equipando a vanguarda com tecnologia balística e têxtil de ponta. Resistência comprovada em campo.
            </p>
          </div>
          
          <div className="flex flex-col gap-8 w-full md:w-auto">
            <div className="flex flex-wrap gap-12 text-[10px] font-black uppercase tracking-[0.3em] text-zinc-400">
              <a href="#" className="hover:text-tactical-green transition-colors">Instagram</a>
              <a href="#" className="hover:text-tactical-green transition-colors">TikTok</a>
              <a href="#" className="hover:text-tactical-green transition-colors">Facebook</a>
            </div>
            <a href="#" className="flex items-center justify-center gap-4 bg-[#25D366] text-black px-12 py-5 font-black uppercase text-sm tracking-tighter hover:scale-105 transition-transform">
              <MessageCircle className="w-6 h-6" />
              WhatsApp Oficial
            </a>
          </div>
        </div>

        <div className="max-w-7xl mx-auto mt-24 pt-12 border-t border-tactical-border/30 flex flex-col md:flex-row justify-between items-center gap-6">
          <span className="font-mono text-[9px] font-bold text-zinc-800 tracking-[0.5em] uppercase">
            © 2024 Strategic Supply Co // Lat: -23.5505 Lon: -46.6333
          </span>
          <div className="flex gap-8 font-mono text-[9px] font-bold text-zinc-800 tracking-[0.5em] uppercase">
            <span>SECURE_LINE_V3</span>
            <span>ALPHA_ONE_VICTOR</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
