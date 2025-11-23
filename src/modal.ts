import { LTState as state } from './state';
import { EMPTY, REPEATED } from './constants';
import { addItem } from './handleItems';

export const showModal = () => {
  document.querySelectorAll('#overlay, #modal').forEach(el => el.classList.remove('hidden'));
}

const hideModal = () => {
  document.querySelectorAll('#overlay, #modal').forEach(el => el.classList.add('hidden'));
  (document.getElementById('textId') as HTMLInputElement).value = '';
  document.dispatchEvent(new CustomEvent('updateErrorModal', { detail: { error: null } }));
}

const submitText = (event: Event) => {
  event.preventDefault();
  event.stopPropagation();

  const { list } = state.getState();
  const textBox = document.getElementById('textId') as HTMLInputElement;
  const text = (textBox as HTMLInputElement).value;
  const cleanText = text.trim();
  // init erroModal
  let errorModal = '';

  // check if empty
  if (!cleanText) {
    errorModal = EMPTY;
  }

  // check if repeated
  const findValue = list.find(item => item.value === cleanText);
  if (findValue) {
    errorModal = REPEATED;
  }

  if (!errorModal) {
    addItem(cleanText);
    (textBox as HTMLInputElement).value = '';
    hideModal();
  }

  document.dispatchEvent(new CustomEvent('updateErrorModal', { detail: { error: errorModal } }));
}

// event to update error in modal
document.addEventListener('updateErrorModal', (event) => {
  const errorModalElem = document.getElementById('errorMsgModal') as HTMLParagraphElement;
  const error = (event as CustomEvent).detail?.error;
  if (error) {
    (errorModalElem as HTMLParagraphElement).textContent = error;
    errorModalElem?.classList.remove('hidden');
    return;
  }

  errorModalElem?.classList.add('hidden');
})

export const initModal = () => {
  const cancelButton = document.getElementById('cancelButton') as HTMLButtonElement;
  const addItemElem = document.getElementById('addItem') as HTMLButtonElement;

  cancelButton?.addEventListener('click', hideModal);
  addItemElem?.addEventListener('click', submitText);
}