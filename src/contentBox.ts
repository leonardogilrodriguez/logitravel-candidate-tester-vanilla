import { LTState as state } from './state';
import type { CustomText } from './types';
import { showModal } from './modal';
import { deleteItem, restoreItem } from './handleItems';
import { MUST_SELECT_ITEM } from './constants';

const toggleString = (item: CustomText) => {
  const element = (document.querySelector(`li[data-timestamp="${item.timestamp}"]`) as HTMLLIElement);
  if (element?.classList.contains('selected')) {
    element?.classList.remove('selected');
  }
  else {
    element?.classList.add('selected');
  }
};

const deleteDoubleClick = (item: CustomText) => {
  deleteItem(item);
  document.dispatchEvent(new CustomEvent('updateErrorMain', { detail: { error: null } }));
}

const deleteFromList = () => {
  const selectedItems = document.querySelectorAll('li.selected') as NodeList;
  let error = '';
  if (!selectedItems.length) {
    error = MUST_SELECT_ITEM;
  }
  else {
    selectedItems.forEach((node: Node) => {
      const { dataset } = node as HTMLLIElement;
      const item = { ...dataset, timestamp: Number(dataset.timestamp) } as CustomText;
      deleteItem(item);
    })
    error = '';
  }

  document.dispatchEvent(new CustomEvent('updateErrorMain', { detail: { error } }));
}

const restoreItemFromList = () => {
  restoreItem();
  document.dispatchEvent(new CustomEvent('updateErrorMain', { detail: { error: null } }));
}

//event when list is changed
document.addEventListener('listsChanged', () => {
  const { list, deletedList } = state.getState();
  const listContainer = document.getElementById('listContainer') as HTMLUListElement;

  listContainer.replaceChildren();
  list.forEach(elem => {
    const newListItem = document.createElement('li') as HTMLLIElement;
    newListItem.dataset.timestamp = elem.timestamp.toString();
    newListItem.dataset.value = elem.value;
    newListItem.textContent = elem.value;
    //define click
    newListItem.addEventListener('click', () => {
      toggleString(elem);
    });

    //define dbclick
    newListItem.addEventListener('dblclick', () => {
      deleteDoubleClick(elem);
    });

    listContainer?.appendChild(newListItem);
  });

  const restoreButton = document.getElementById('restoreBtn') as HTMLButtonElement;
  restoreButton.disabled = deletedList.length === 0;
});

//event to update error in main
document.addEventListener('updateErrorMain', (event) => {
  const errorMain = (event as CustomEvent).detail?.error;
  const errorMainElem = document.getElementById('errorMsgMain') as HTMLParagraphElement;
  if (errorMain) {
    (errorMainElem as HTMLParagraphElement).textContent = errorMain;
    errorMainElem?.classList.remove('hidden');
    return;
  }

  errorMainElem?.classList.add('hidden');
})

export const initContentBox = () => {
  const showModalButton = document.getElementById('showModalButton') as HTMLButtonElement;
  const deleteButton = document.getElementById('deleteBtn') as HTMLButtonElement;
  const restoreButton = document.getElementById('restoreBtn') as HTMLButtonElement;
  showModalButton?.addEventListener('click', showModal);
  deleteButton?.addEventListener('click', deleteFromList);
  restoreButton?.addEventListener('click', restoreItemFromList);
}