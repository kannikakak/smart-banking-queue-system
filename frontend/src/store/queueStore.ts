import { create } from 'zustand';

interface QueueState {
  currentQueue: number;
  totalInQueue: number;
  estimatedWaitTime: number;
  setQueueData: (data: { currentQueue: number; totalInQueue: number; estimatedWaitTime: number }) => void;
  resetQueue: () => void;
}

export const useQueueStore = create<QueueState>((set) => ({
  currentQueue: 0,
  totalInQueue: 0,
  estimatedWaitTime: 0,
  setQueueData: (data) => set(data),
  resetQueue: () => set({ currentQueue: 0, totalInQueue: 0, estimatedWaitTime: 0 }),
}));
