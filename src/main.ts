import './style.css'
import { initModal } from './modal';
import { initContentBox } from './contentBox';
import { LTState as state } from './state';

export const init = () => {
  document.querySelector<HTMLDivElement>('#app')!.innerHTML = `
    <div class="mainBox">
      <h1>This is a technical proof</h1>
      <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.</p>
      <ul id="listContainer" class="textWrapper"></ul>
      <p class="errorMessage hidden" id="errorMsgMain" data-testid="errorMsgMain"></p>
      <div class="buttonSection">
        <div class="leftSide">
          <button id="restoreBtn" class="buttonSecondary" name="restore" title="restore" disabled="">
            <svg width="800px" height="800px" viewBox="0 0 25 25" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M5.88468 17C7.32466 19.1128 9.75033 20.5 12.5 20.5C16.9183 20.5 20.5 16.9183 20.5 12.5C20.5 8.08172 16.9183 4.5 12.5 4.5C8.08172 4.5 4.5 8.08172 4.5 12.5V13.5" stroke="#121923" stroke-width="1.2"></path><path d="M7 11L4.5 13.5L2 11" stroke="#121923" stroke-width="1.2"></path>
            </svg>
          </button>
          <button id="deleteBtn" class="buttonSecondary" name="delete" title="delete">Delete</button>
        </div>
      <div class="rightSide">
        <button id="showModalButton" class="buttonPrimary" name="add" title="add item">Add</button>
      </div>
    </div>
  </div>
  <div id="overlay" class="overlay fade-in hidden"></div>
  <form id="modal" role="form" class="mainBox formBox slide-in hidden">
    <p>Add item to list</p>
    <input id="textId" placeholder="Type the text here..." autocomplete="off" type="text">
    <p class="errorMessage hidden" id="errorMsgModal"></p>
    <div>
      <button id="addItem" type="submit" title="Add Text" class="buttonPrimary">Add</button>
      <button id="cancelButton" type="button" title="Cancel" class="buttonSecondary">Cancel</button>
    </div>
  </form>
  `

  // persist and retrieve from localstorage logic
  window.addEventListener("load", () => {
    initModal();
    initContentBox();
    const storedList = JSON.parse(localStorage.getItem("logitravel-vnl-list") || "[]");
    const storedDeletedList = JSON.parse(localStorage.getItem("logitravel-vnl-deleted-list") || "[]");
    state.setLists({ list: storedList, deletedList: storedDeletedList })
    document.dispatchEvent(new CustomEvent('listsChanged', {}));
  });

  window.addEventListener("beforeunload", () => {
    const { list, deletedList } = state.getState();
    localStorage.setItem("logitravel-vnl-list", JSON.stringify(list));
    localStorage.setItem("logitravel-vnl-deleted-list", JSON.stringify(deletedList));
  });
}




