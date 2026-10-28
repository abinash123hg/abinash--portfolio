import React from 'react';
import { motion } from 'motion/react';
import { Plus, Coffee, ShoppingBag, Car, TrainFront, GraduationCap } from 'lucide-react';
import { sound } from '../utils/audioHaptics';
import { IOS_SPRING } from '../utils/motion';

const CARDS = [
  {
    id: 'portfolio',
    name: 'Portfolio Pass',
    subtitle: 'AI/ML Engineer · 2027',
    last4: '2027',
    gradient: 'linear-gradient(135deg, #1c3f69 0%, #0a84ff 55%, #5ac8fa 100%)',
    accent: '#ffd60a'
  },
  {
    id: 'transit',
    name: 'Namma Metro',
    subtitle: 'Transit card · ₹420 balance',
    last4: '8842',
    gradient: 'linear-gradient(135deg, #0f3d2e 0%, #30d158 60%, #a7f3c9 100%)',
    accent: '#ffffff'
  },
  {
    id: 'student',
    name: 'CUTM Student ID',
    subtitle: 'B.Tech CSE · 2023-2027',
    last4: '0412',
    gradient: 'linear-gradient(135deg, #2d1b4e 0%, #bf5af2 60%, #ff375f 100%)',
    accent: '#ffffff'
  }
];

const TRANSACTIONS = [
  { id: 't1', name: 'Third Wave Coffee', meta: 'Food & Drink', amount: '−₹240', Icon: Coffee, color: '#ff9f0a' },
  { id: 't2', name: 'NVIDIA Store', meta: 'Shopping', amount: '−₹12,499', Icon: ShoppingBag, color: '#30d158' },
  { id: 't3', name: 'Metro top-up', meta: 'Transit', amount: '+₹500', Icon: TrainFront, color: '#0a84ff', positive: true },
  { id: 't4', name: 'Uber', meta: 'Ride to office', amount: '−₹186', Icon: Car, color: '#8e8e93' },
  { id: 't5', name: 'CUTM Library', meta: 'Fine cleared', amount: '−₹60', Icon: GraduationCap, color: '#bf5af2' }
];

export const WalletApp: React.FC = () => {
  const [activeCard, setActiveCard] = React.useState('portfolio');

  return (
    <div className="flex-1 min-h-0 w-full flex flex-col bg-black text-white overflow-hidden" data-testid="wallet-app">
      <div className="flex-1 min-h-0 overflow-y-auto no-scrollbar px-4 pt-1 pb-4">
        <div className="flex items-center justify-between mb-3">
          <h1 className="text-[32px] leading-none font-bold tracking-tight">Wallet</h1>
          <button
            type="button"
            onClick={() => sound.tap()}
            aria-label="Add card"
            className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center active:scale-95"
          >
            <Plus className="w-4 h-4 text-[#0a84ff]" />
          </button>
        </div>

        <div className="flex gap-3 overflow-x-auto no-scrollbar snap-x snap-mandatory pb-1">
          {CARDS.map((card) => (
            <motion.button
              key={card.id}
              type="button"
              whileTap={{ scale: 0.98 }}
              transition={IOS_SPRING}
              onClick={() => {
                sound.tap();
                setActiveCard(card.id);
              }}
              data-testid={`wallet-card-${card.id}`}
              aria-pressed={activeCard === card.id}
              className={`snap-center shrink-0 w-[300px] h-[172px] rounded-[16px] p-3.5 text-left relative overflow-hidden ${
                activeCard === card.id ? 'ring-2 ring-white/70' : 'ring-1 ring-white/15'
              }`}
              style={{ background: card.gradient, boxShadow: '0 14px 30px rgba(0,0,0,0.5)' }}
            >
              <div className="absolute -right-10 -top-14 w-44 h-44 rounded-full bg-white/10 blur-2xl" />
              <div className="flex items-start justify-between">
                <div className="text-[11px] font-semibold tracking-wide text-white/85">{card.name}</div>
                <span className="text-[16px] leading-none" style={{ color: card.accent }}>
                  )))
                </span>
              </div>
              <div
                className="mt-5 w-9 h-[26px] rounded-[5px] border border-white/35"
                style={{ background: 'linear-gradient(135deg, rgba(255,255,255,0.75), rgba(255,255,255,0.28))' }}
              />
              <div className="absolute bottom-3.5 left-3.5 right-3.5">
                <div className="text-[17px] font-semibold tracking-[0.18em] text-white/95">•••• {card.last4}</div>
                <div className="flex items-end justify-between mt-1">
                  <span className="text-[10px] text-white/70">{card.subtitle}</span>
                  <span className="text-[10px] font-semibold uppercase tracking-wider text-white/85">Visa</span>
                </div>
              </div>
            </motion.button>
          ))}
        </div>

        <div className="mt-4 rounded-2xl bg-[#141416] border border-white/8 overflow-hidden">
          <div className="px-3.5 pt-3 pb-1 flex items-center justify-between">
            <h2 className="text-[15px] font-semibold">Latest Transactions</h2>
            <button type="button" onClick={() => sound.tap()} className="text-[11px] text-[#0a84ff]">
              See All
            </button>
          </div>
          {TRANSACTIONS.map((transaction, index) => {
            const Icon = transaction.Icon;
            return (
              <button
                key={transaction.id}
                type="button"
                onClick={() => sound.tap()}
                className={`w-full flex items-center gap-3 px-3.5 py-2.5 text-left ${
                  index > 0 ? 'border-t border-white/8' : ''
                }`}
              >
                <span
                  className="w-9 h-9 rounded-full flex items-center justify-center shrink-0"
                  style={{ background: `${transaction.color}26`, color: transaction.color }}
                >
                  <Icon className="w-4 h-4" />
                </span>
                <span className="flex-1 min-w-0">
                  <span className="block text-[13px] font-medium truncate">{transaction.name}</span>
                  <span className="block text-[10px] text-white/40 truncate">{transaction.meta}</span>
                </span>
                <span className={`text-[13px] tabular-nums ${transaction.positive ? 'text-[#30d158]' : 'text-white/85'}`}>
                  {transaction.amount}
                </span>
              </button>
            );
          })}
        </div>

        <p className="text-center text-[9px] text-white/35 mt-3">Demo cards · no real payment data</p>
      </div>
    </div>
  );
};
