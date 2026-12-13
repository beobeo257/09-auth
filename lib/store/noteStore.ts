import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { CreateNoteParams } from "@/lib/api/clientApi";

interface NoteDraftStore {
  draft: CreateNoteParams;
  setDraft: (note: Partial<CreateNoteParams>) => void;
  clearDraft: () => void;
}

const initialDraft: CreateNoteParams = {
  title: "",
  content: "",
  tag: "Todo",
};

export const useNoteDraftStore = create<NoteDraftStore>()(
  persist(
    (set) => ({
      draft: initialDraft,
      setDraft: (note) =>
        set((state) => ({
          draft: { ...state.draft, ...note },
        })),
      clearDraft: () => set({ draft: initialDraft }),
    }),
    {
      name: "note-draft",
      partialize: (state) => ({ draft: state.draft }),
    },
  ),
);
