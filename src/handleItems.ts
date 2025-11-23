import { LTState as state } from './state';
import type { CustomText } from './types';

const delay = (ms: number) => new Promise(res => setTimeout(res, ms));

/** add item */
export const addItem = (text: string) => {
  const { list, deletedList } = state.getState();
  const datedItem = { timestamp: Date.now(), value: text };
  const newList = [...list, datedItem];
  const newDeletedList = deletedList.filter((el) => el.value !== text);
  state.setLists({ list: newList, deletedList: newDeletedList });

  //disptach event
  document.dispatchEvent(new CustomEvent('listsChanged', {}));
}

/** remove item */
export const deleteItem = async(item: CustomText) => {
  const { list, deletedList } = state.getState();
  const newList = list.filter((el) => el.timestamp !== item.timestamp);
  let currentMilliSecond = Date.now();
  if (deletedList.find(item => item.timestamp === currentMilliSecond)) {
    await delay(1);
    currentMilliSecond = Date.now();
  }
  const updateDeletedItem = { timestamp: currentMilliSecond, value: item.value };
  const newDeletedList = [ updateDeletedItem, ...deletedList ];
  state.setLists({ list: newList, deletedList: newDeletedList });

  //dispatch event
  document.dispatchEvent(new CustomEvent('listsChanged', {}));
};

/** retore item */
export const restoreItem = () => {
  const { list, deletedList } = state.getState();
  const currentDeletedList = deletedList;
  if (currentDeletedList.length) {
    const shiftItem = currentDeletedList.shift();
    if (shiftItem) {
      const updatedList = [...list, shiftItem];
      state.setLists({ list: updatedList, deletedList: [...currentDeletedList] });
    }
  }
  
  //dispatch event
  document.dispatchEvent(new CustomEvent('listsChanged', {}));
}