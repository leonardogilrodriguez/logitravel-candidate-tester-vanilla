import type { CustomText } from './types';

// Exportar interfaces por separado
export interface State {
  list: CustomText[];
  deletedList: CustomText[];
}

// Implementación como objeto constante
export const LTState = {
  state: {
    list: [] as CustomText[],
    deletedList: [] as CustomText[],
  },

  setLists({ list = [], deletedList = [] }: State) {
    this.state.list = list;
    this.state.deletedList = deletedList;
  },

  getState() {
    return this.state;
  }
};