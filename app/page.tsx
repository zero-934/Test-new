"use client"

import { useState } from "react"
import { Home, Gamepad2, History, User, ChevronRight, Zap, Sparkles, Layers, ChevronDown, Settings, ArrowLeft, X } from "lucide-react"

type Category = "SKILL" | "CHANCE" | "SLOTS" | "SOON"

interface Game {
  name: string
  category: Category
  rtp: string
  featured?: boolean
  hot?: boolean
}

const games: Game[] = [
  { name: "Jett", category: "SKILL", rtp: "96%", featured: true, hot: true },
  { name: "Shatter Step", category: "SKILL", rtp: "97%", hot: true },
  { name: "Flap Fortune", category: "SKILL", rtp: "95%" },
  { name: "Dice", category: "CHANCE", rtp: "98%", hot: true },
  { name: "Dice Duel", category: "CHANCE", rtp: "97%" },
  { name: "Mines", category: "CHANCE", rtp: "97%" },
  { name: "Ball Drop", category: "CHANCE", rtp: "96%" },
  { name: "The Alchemist", category: "SLOTS", rtp: "96%", hot: true },
  { name: "Midnight Masquerade", category: "SLOTS", rtp: "97%" },
  { name: "Surge", category: "SLOTS", rtp: "95%" },
  { name: "Inferno", category: "SLOTS", rtp: "94%" },
  { name: "Shadow Roulette", category: "SOON", rtp: "97%" },
  { name: "Phantom Poker", category: "SOON", rtp: "98%" },
  { name: "Obsidian Blackjack", category: "SOON", rtp: "99%" },
  { name: "Neon Keno", category: "SOON", rtp: "92%" },
  { name: "Dark Horse Racing", category: "SOON", rtp: "94%" },
  { name: "Lunar Crash", category: "SOON", rtp: "97%" },
  { name: "Void Plinko", category: "SOON", rtp: "96%" },
  { name: "Cipher Wheel", category: "SOON", rtp: "95%" },
  { name: "Spectre Scratch", category: "SOON", rtp: "93%" },
  { name: "Abyss Baccarat", category: "SOON", rtp: "98%" },
]

const categoryIcons: Record<Category, typeof Zap> = {
  SKILL: Zap,
  CHANCE: Sparkles,
  SLOTS: Layers,
  SOON: Sparkles,
}

function FeaturedCard({ game }: { game: Game }) {
  return (
    <button className="relative w-full aspect-[16/9] bg-card rounded-[16px] border border-border overflow-hidden transition-transform duration-150 active:scale-[0.98]">
      <div className="absolute inset-0 bg-[#0a0a0a]" />
      
      {/* Content overlay */}
      <div className="absolute inset-0 flex flex-col justify-between p-4">
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-2">
            <span className="px-2 py-1 bg-gold/20 text-gold text-[10px] font-semibold uppercase rounded-full">
              Featured
            </span>
            {game.hot && (
              <span className="px-2 py-1 bg-danger/20 text-danger text-[10px] font-semibold uppercase rounded-full">
                Hot
              </span>
            )}
          </div>
          <span className="text-[11px] text-muted">{game.rtp} RTP</span>
        </div>
        
        <div className="flex items-end justify-between">
          <div>
            <span className="text-[10px] text-muted uppercase tracking-wider">{game.category}</span>
            <h2 className="text-2xl font-semibold text-foreground">{game.name}</h2>
          </div>
          <div className="px-5 py-2.5 bg-gold text-black text-sm font-semibold rounded-[10px]">
            PLAY NOW
          </div>
        </div>
      </div>
    </button>
  )
}

function CompactCard({ game }: { game: Game }) {
  const isSoon = game.category === "SOON"
  const Icon = categoryIcons[game.category]

  return (
    <button
      className="flex-shrink-0 w-[140px] text-left bg-card rounded-[12px] border border-border overflow-hidden transition-transform duration-150 active:scale-[0.97]"
      disabled={isSoon}
    >
      <div className="relative aspect-square bg-[#0a0a0a] flex items-center justify-center">
        <Icon className={`w-8 h-8 ${isSoon ? 'text-inactive' : 'text-muted'}`} />
        {game.hot && !isSoon && (
          <span className="absolute top-2 right-2 w-2 h-2 bg-danger rounded-full" />
        )}
      </div>
      <div className="p-3">
        <div className="flex items-center justify-between mb-1">
          <span className="text-xs font-medium text-foreground truncate">{game.name}</span>
        </div>
        <span className="text-[10px] text-muted">{game.rtp}</span>
      </div>
    </button>
  )
}

function GameCard({ game, size = "normal" }: { game: Game; size?: "normal" | "large" }) {
  const isSoon = game.category === "SOON"
  const Icon = categoryIcons[game.category]

  if (size === "large") {
    return (
      <button
        className="col-span-2 text-left bg-card rounded-[14px] border border-border overflow-hidden transition-transform duration-150 active:scale-[0.98]"
        disabled={isSoon}
      >
        <div className="flex">
          <div className="relative w-1/2 aspect-[4/3] bg-[#0a0a0a] flex items-center justify-center">
            <Icon className={`w-12 h-12 ${isSoon ? 'text-inactive' : 'text-muted'}`} />
            {game.hot && !isSoon && (
              <span className="absolute top-3 left-3 px-2 py-0.5 bg-danger/20 text-danger text-[9px] font-semibold uppercase rounded-full">
                Hot
              </span>
            )}
          </div>
          <div className="flex-1 p-4 flex flex-col justify-between">
            <div>
              <span className="text-[10px] text-muted uppercase tracking-wider">{game.category}</span>
              <h3 className="text-lg font-semibold text-foreground mt-0.5">{game.name}</h3>
              <span className="text-xs text-muted">{game.rtp} RTP</span>
            </div>
            <div
              className={`w-full py-2 rounded-[8px] text-center text-xs font-semibold ${
                isSoon
                  ? "bg-surface text-inactive"
                  : "bg-gold text-black"
              }`}
            >
              {isSoon ? "Coming Soon" : "PLAY"}
            </div>
          </div>
        </div>
      </button>
    )
  }

  return (
    <button
      className="text-left bg-card rounded-[12px] border border-border overflow-hidden transition-transform duration-150 active:scale-[0.97]"
      disabled={isSoon}
    >
      <div className="relative aspect-[4/3] bg-[#0a0a0a] flex items-center justify-center">
        <Icon className={`w-10 h-10 ${isSoon ? 'text-inactive' : 'text-muted'}`} />
        {game.hot && !isSoon && (
          <span className="absolute top-2 right-2 w-2 h-2 bg-danger rounded-full" />
        )}
      </div>
      <div className="p-3 flex flex-col gap-2">
        <div className="flex items-center justify-between">
          <span className="text-sm font-medium text-foreground">{game.name}</span>
          <span className="text-[10px] text-muted">{game.rtp}</span>
        </div>
        <div
          className={`w-full py-2 rounded-[8px] text-center text-xs font-semibold ${
            isSoon
              ? "bg-surface text-inactive"
              : "bg-gold text-black"
          }`}
        >
          {isSoon ? "Coming Soon" : "PLAY"}
        </div>
      </div>
    </button>
  )
}

function SectionHeader({ title, count }: { title: string; count: number }) {
  return (
    <div className="flex items-center justify-between mb-3">
      <div className="flex items-center gap-2">
        <h2 className="text-base font-semibold text-foreground">{title}</h2>
        <span className="text-xs text-muted">({count})</span>
      </div>
      <button className="flex items-center gap-1 text-xs text-gold">
        See all <ChevronRight className="w-3 h-3" />
      </button>
    </div>
  )
}

const betAmounts = [1, 2, 5, 10, 25, 50, 100, 250, 500]

function BetOverlay({ 
  isOpen, 
  onClose, 
  selectedBet, 
  onSelectBet 
}: { 
  isOpen: boolean
  onClose: () => void
  selectedBet: number
  onSelectBet: (bet: number) => void 
}) {
  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-[100] flex items-end justify-center">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/70 backdrop-blur-sm"
        onClick={onClose}
      />
      
      {/* Overlay Content */}
      <div className="relative w-full max-w-md bg-card border-t border-border rounded-t-[20px] p-5 pb-8 animate-in slide-in-from-bottom duration-300">
        <div className="flex items-center justify-between mb-5">
          <h3 className="text-lg font-semibold text-foreground">Select Bet Amount</h3>
          <button 
            onClick={onClose}
            className="p-2 rounded-full bg-surface hover:bg-border transition-colors"
          >
            <X className="w-4 h-4 text-muted" />
          </button>
        </div>
        
        <div className="grid grid-cols-3 gap-3">
          {betAmounts.map((amount) => (
            <button
              key={amount}
              onClick={() => {
                onSelectBet(amount)
                onClose()
              }}
              className={`py-3 px-4 rounded-[12px] border text-sm font-semibold transition-all ${
                selectedBet === amount
                  ? "bg-gold text-black border-gold"
                  : "bg-surface text-foreground border-border hover:border-gold/50"
              }`}
            >
              ${amount}
            </button>
          ))}
        </div>
        
        <div className="mt-5 pt-4 border-t border-border">
          <div className="flex items-center justify-between text-sm">
            <span className="text-muted">Current bet</span>
            <span className="text-gold font-semibold">${selectedBet}</span>
          </div>
        </div>
      </div>
    </div>
  )
}

export default function CasinoLobby() {
  const [activeNav, setActiveNav] = useState(0)
  const [walletConnected, setWalletConnected] = useState(true)
  const [walletBalance, setWalletBalance] = useState(428.40)
  const [selectedBet, setSelectedBet] = useState(10)
  const [isBetOverlayOpen, setIsBetOverlayOpen] = useState(false)
  const [showBackButton, setShowBackButton] = useState(false)

  const featuredGame = games.find(g => g.featured)!
  const skillGames = games.filter(g => g.category === "SKILL")
  const chanceGames = games.filter(g => g.category === "CHANCE")
  const slotGames = games.filter(g => g.category === "SLOTS")
  const soonGames = games.filter(g => g.category === "SOON")
  const hotGames = games.filter(g => g.hot && !g.featured)

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Bet Selection Overlay */}
      <BetOverlay 
        isOpen={isBetOverlayOpen}
        onClose={() => setIsBetOverlayOpen(false)}
        selectedBet={selectedBet}
        onSelectBet={setSelectedBet}
      />

      {/* Header */}
      <header className="sticky top-0 z-50 bg-background/95 backdrop-blur-sm px-4 py-3 flex items-center justify-between border-b border-border">
        {/* Left: JETT logo / Back button */}
        <button 
          className="flex items-center min-w-[60px]"
          onClick={() => setShowBackButton(!showBackButton)}
        >
          {showBackButton ? (
            <ArrowLeft className="w-5 h-5 text-foreground" />
          ) : (
            <span className="text-lg font-light text-foreground tracking-[0.25em] uppercase">
              jett
            </span>
          )}
        </button>

        {/* Center: Wallet Balance & Bet Selector */}
        <div className="flex items-center gap-2">
          {walletConnected ? (
            <>
              {/* Wallet Balance */}
              <button className="flex items-center gap-1.5 bg-surface px-3 py-1.5 rounded-full border border-border hover:border-border/80 transition-colors">
                <span className="text-foreground text-sm font-medium">${walletBalance.toFixed(2)}</span>
                <ChevronDown className="w-3.5 h-3.5 text-muted" />
              </button>
              
              {/* Bet Amount */}
              <button 
                onClick={() => setIsBetOverlayOpen(true)}
                className="flex items-center gap-1.5 bg-gold/10 px-3 py-1.5 rounded-full border border-gold/30 hover:border-gold/50 transition-colors"
              >
                <span className="text-gold text-sm font-semibold">${selectedBet}</span>
                <ChevronDown className="w-3.5 h-3.5 text-gold" />
              </button>
            </>
          ) : (
            <button 
              onClick={() => setWalletConnected(true)}
              className="px-4 py-1.5 rounded-full border border-gold text-gold text-xs font-semibold hover:bg-gold/10 transition-colors"
            >
              Connect Wallet
            </button>
          )}
        </div>

        {/* Right: Settings */}
        <button className="p-2 rounded-full bg-surface border border-border hover:border-border/80 transition-colors">
          <Settings className="w-4 h-4 text-muted" />
        </button>
      </header>

      {/* Main Content */}
      <main className="flex-1 pb-24 overflow-y-auto">
        {/* Featured Hero */}
        <section className="px-4 pt-4 pb-6">
          <FeaturedCard game={featuredGame} />
        </section>

        {/* Hot Games - Horizontal Scroll */}
        <section className="pb-6">
          <div className="px-4">
            <SectionHeader title="Hot Right Now" count={hotGames.length} />
          </div>
          <div className="flex gap-3 overflow-x-auto px-4 pb-2 scrollbar-hide">
            {hotGames.map((game) => (
              <CompactCard key={game.name} game={game} />
            ))}
          </div>
        </section>

        {/* Skill Games */}
        <section className="px-4 pb-6">
          <SectionHeader title="Skill Games" count={skillGames.length} />
          <div className="grid grid-cols-2 gap-3">
            {skillGames.slice(0, 1).map((game) => (
              <GameCard key={game.name} game={game} size="large" />
            ))}
            {skillGames.slice(1).map((game) => (
              <GameCard key={game.name} game={game} />
            ))}
          </div>
        </section>

        {/* Chance Games */}
        <section className="px-4 pb-6">
          <SectionHeader title="Games of Chance" count={chanceGames.length} />
          <div className="grid grid-cols-2 gap-3">
            {chanceGames.map((game, i) => (
              <GameCard key={game.name} game={game} size={i === 0 ? "large" : "normal"} />
            ))}
          </div>
        </section>

        {/* Slots */}
        <section className="pb-6">
          <div className="px-4">
            <SectionHeader title="Slots" count={slotGames.length} />
          </div>
          <div className="flex gap-3 overflow-x-auto px-4 pb-2 scrollbar-hide">
            {slotGames.map((game) => (
              <CompactCard key={game.name} game={game} />
            ))}
          </div>
        </section>

        {/* Coming Soon */}
        <section className="px-4 pb-6">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <h2 className="text-base font-semibold text-foreground">Coming Soon</h2>
              <span className="text-xs text-muted">({soonGames.length})</span>
            </div>
          </div>
          <div className="grid grid-cols-3 gap-2">
            {soonGames.slice(0, 6).map((game) => (
              <div key={game.name} className="bg-card rounded-[10px] border border-border p-3 opacity-60">
                <div className="aspect-square bg-[#0a0a0a] rounded-[6px] mb-2 flex items-center justify-center">
                  <Sparkles className="w-6 h-6 text-inactive" />
                </div>
                <span className="text-[11px] font-medium text-muted truncate block">{game.name}</span>
              </div>
            ))}
          </div>
          {soonGames.length > 6 && (
            <button className="w-full mt-3 py-2.5 border border-border rounded-[10px] text-xs font-medium text-muted">
              +{soonGames.length - 6} more coming
            </button>
          )}
        </section>
      </main>

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 bg-background/95 backdrop-blur-sm border-t border-border px-4 py-3 safe-area-inset-bottom">
        <div className="flex items-center justify-around">
          {[
            { icon: Home, label: "Home" },
            { icon: Gamepad2, label: "Games" },
            { icon: History, label: "History" },
            { icon: User, label: "Profile" },
          ].map((item, index) => (
            <button
              key={index}
              onClick={() => setActiveNav(index)}
              className="flex flex-col items-center gap-1 p-2"
            >
              <item.icon
                className={`w-5 h-5 transition-colors ${
                  activeNav === index ? "text-gold" : "text-inactive"
                }`}
              />
              <span className={`text-[10px] transition-colors ${
                activeNav === index ? "text-gold" : "text-inactive"
              }`}>
                {item.label}
              </span>
            </button>
          ))}
        </div>
      </nav>
    </div>
  )
}
