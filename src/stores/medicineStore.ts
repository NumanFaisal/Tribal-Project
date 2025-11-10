import { create } from 'zustand';
import { asyncStorage } from '../lib/storage';

export interface Medicine {
  id: string;
  name: string;
  dosage: string;
  times: string[];
}

interface MedicineState {
  medicines: Medicine[];
  addMedicine: (medicine: Omit<Medicine, 'id'>) => void;
  deleteMedicine: (id: string) => void;
  loadMedicines: () => void;
}

export const useMedicineStore = create<MedicineState>((set, get) => ({
  medicines: [],
  
  addMedicine: async (medicine) => {
    const newMedicine = {
      ...medicine,
      id: Date.now().toString()
    };
    const updatedMedicines = [...get().medicines, newMedicine];
    set({ medicines: updatedMedicines });
    try {
      await asyncStorage.set('medicines', JSON.stringify(updatedMedicines));
    } catch (error) {
      console.warn('Error saving medicines:', error);
    }
  },
  
  deleteMedicine: async (id) => {
    const updatedMedicines = get().medicines.filter(m => m.id !== id);
    set({ medicines: updatedMedicines });
    try {
      await asyncStorage.set('medicines', JSON.stringify(updatedMedicines));
    } catch (error) {
      console.warn('Error deleting medicine:', error);
    }
  },
  
  loadMedicines: async () => {
    try {
      const stored = await asyncStorage.getString('medicines');
      if (stored) {
        set({ medicines: JSON.parse(stored) });
      }
    } catch (error) {
      console.warn('Error loading medicines:', error);
    }
  }
}));
