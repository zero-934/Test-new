"use client"

import { useState } from "react"
import { Home, Gamepad2, History, User } from "lucide-react"

type Category = "SKILL" | "CHANCE" | "SLOTS" | "SOON"

interface Game {
  name: string
  category: Category
  rtp: string
}

const games: Game[] = [
  // SKILL games
  { name: "Jett", category: "SKILL", rtp: "96%" },
  { name: "Shatter Step", category: "SKILL", rtp: "97%" },
  { name: "Flap Fortune", category: "SKILL", rtp: "95%" },
  // CHANCE games
  { name: "Dice", category: "CHANCE", rtp: "98%" },
  { name: "Mines", category: "CHANCE", rtp: "97%" },
  { name: "Ball Drop", category: "CHANCE", rtp: "96%" },
  // SLOTS games
  { name: "Masquerade", category: "SLOTS", rtp: "96%" },
  { name: "Alchemist", category: "SLOTS", rtp: "95%" },
  { name: "Midnight Slots", category: "SLOTS", rtp: "94%" },
  { name: "Eclipse Slots", category: "SLOTS", rtp: "96%" },
  // SOON games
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

const filters = ["All", "Skill", "Chance", "Slots", "Soon"] as const
type Filter = (typeof filters)[number]

function GameCard({ game }: { game: Game }) {
  const isSoon = game.category === "SOON"

  return (
    <button
      className="w-full text-left bg-card rounded-[12px] border border-border overflow-hidden transition-transform duration-150 active:scale-[0.97]"
      disabled={isSoon}
    >
      {/* Image placeholder area - 60% height */}
      <div className="relative aspect-[4/3] bg-[#0a0a0a]">
        <span className="absolute top-2 left-2 text-[10px] font-medium tracking-wide text-muted uppercase">
          {game.category}
        </span>
      </div>

      {/* Info area - 40% height */}
      <div className="p-3 flex flex-col gap-2">
        <div className="flex items-center justify-between">
          <span className="text-sm font-medium text-foreground">
            {game.name}
          </span>
          <span className="text-[10px] text-muted">{game.rtp} RTP</span>
        </div>

        <div
          className={`w-full py-2 rounded-[8px] text-center text-xs font-medium transition-colors ${
            isSoon
              ? "bg-surface text-inactive cursor-not-allowed"
              : "bg-gold text-black"
          }`}
        >
          {isSoon ? "Coming Soon" : "PLAY"}
        </div>
      </div>
    </button>
  )
}

export default function CasinoLobby() {
  const [activeFilter, setActiveFilter] = useState<Filter>("All")
  const [activeNav, setActiveNav] = useState(0)

  const filteredGames = games.filter((game) => {
    if (activeFilter === "All") return true
    return game.category === activeFilter.toUpperCase()
  })

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-background px-4 py-3 flex items-center justify-between">
        <span className="text-lg font-light text-white tracking-wide">
          jett
        </span>

        {/* SOL Balance Pill */}
        <div className="bg-surface px-3 py-1.5 rounded-full">
          <span className="text-gold text-sm font-medium">
            {"◎ 2.40"}
          </span>
        </div>

        {/* Connect Wallet Button */}
        <button className="px-3 py-1.5 rounded-[8px] border border-gold text-gold text-xs font-medium">
          Connect Wallet
        </button>
      </header>

      {/* Filter Tabs */}
      <div className="px-4 py-3 overflow-x-auto scrollbar-hide">
        <div className="flex gap-2">
          {filters.map((filter) => (
            <button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${
                activeFilter === filter
                  ? "bg-gold text-black"
                  : "bg-surface text-muted"
              }`}
            >
              {filter}
            </button>
          ))}
        </div>
      </div>

      {/* Game Grid */}
      <main className="flex-1 px-4 pb-24 overflow-y-auto">
        <div className="grid grid-cols-2 gap-3">
          {filteredGames.map((game) => (
            <GameCard key={game.name} game={game} />
          ))}
        </div>
      </main>

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 bg-background border-t border-border px-4 py-3">
        <div className="flex items-center justify-around">
          {[Home, Gamepad2, History, User].map((Icon, index) => (
            <button
              key={index}
              onClick={() => setActiveNav(index)}
              className="p-2"
            >
              <Icon
                className={`w-6 h-6 ${
                  activeNav === index ? "text-gold" : "text-inactive"
                }`}
              />
            </button>
          ))}
        </div>
      </nav>
    </div>
  )
}
