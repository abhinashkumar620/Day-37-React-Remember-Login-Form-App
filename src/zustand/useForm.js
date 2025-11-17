// zustand/useForm.js
import { create } from "zustand";
import { persist } from "zustand/middleware";

export const useForm = create(
  persist(
    (set) => ({
      formData: {
        username: '',
        password: '',
        rememberMe: false
      },
      // Can merge or replace form data based on the second argument
      setFormdata: (payload, replace = false) => set((state) => ({
        formData: replace ? payload : { ...state.formData, ...payload }
      })),
    }),
    {
      name: 'form', // localStorage key
      partialize: (state) => ({ formData: state.formData }), // only persist formData
    }
  )
);
