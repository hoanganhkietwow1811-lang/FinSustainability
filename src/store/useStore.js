import { create } from 'zustand';

const useStore = create((set) => ({
  // User State
  name: 'Young Changemaker',
  balance: 1000, // Virtual Capital
  ecopoints: 0,
  
  // Progress
  hasOnboarded: false,
  completedModules: [],
  currentModule: 0,
  
  // Mindset (from Onboarding)
  moneyMindset: null, // 'good', 'bad', 'neutral'
  careAboutEnvironment: null, // boolean

  // Actions
  setOnboardingData: (mindset, care) => set({ 
    moneyMindset: mindset, 
    careAboutEnvironment: care,
    hasOnboarded: true 
  }),

  completeModule: (moduleId, pointsReward) => set((state) => {
    if (state.completedModules.includes(moduleId)) return state;
    return {
      completedModules: [...state.completedModules, moduleId],
      ecopoints: state.ecopoints + pointsReward
    };
  }),

  spendBalance: (amount) => set((state) => ({
    balance: Math.max(0, state.balance - amount)
  })),

  earnPoints: (amount) => set((state) => ({
    ecopoints: state.ecopoints + amount
  })),
  
  resetProgress: () => set({
    balance: 1000,
    ecopoints: 0,
    completedModules: [],
    hasOnboarded: false
  })
}));

export default useStore;
