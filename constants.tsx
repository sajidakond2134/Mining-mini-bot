
export const MINING_SESSION_DURATION = 30 * 60; // 30 minutes in seconds
export const MINING_RATE_PER_SECOND = 0.5; // Adjusted for ~$0.50/day target
// Economy Math: 
// $0.50 USD / day target.
// Let's say 1,000,000 Cubic Coins = $1.00 USD.
// $0.50 = 500,000 Coins.
// If active mining 5 hours/day (10 sessions): 500,000 / 18,000s = ~27.7 Coins/sec.
// But we want it to feel big: 500,000 coins / 24 hours = 20,833 / hr.
export const DISPLAY_MINING_RATE = 20833; // Coins per hour

export const PRICES = {
  ENERGY_REFILL: 5000,
  KNIFE_REFILL: 8000
};

export const INITIAL_STATS = {
  DAILY_ENERGY: 10,
  DAILY_KNIVES: 10
};

// Leveling System: XP required for level L = (L-1)^2 * XP_BASE
export const XP_BASE = 50000;
