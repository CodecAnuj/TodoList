const mainTodoElem = document.querySelector(".todo-lists-elem");
const inputValue = document.getElementById("inputValue");

const getTodoListFromLocal = () => {
  const data = localStorage.getItem("yourTodoList");
  parseData = JSON.parse(data);
  return parseData;
};

const addTodoListLocalStorage = (localTodoLists) => {
  const storedData = JSON.stringify(localTodoLists);
  return localStorage.setItem("yourTodoList", storedData);
};

let localTodoLists = getTodoListFromLocal() || [];

// ✅ ADD todo element dynamically
const addTodoDynamicElement = (curElem) => {
  const divElement = document.createElement("div");
  divElement.classList.add("main_todo_div", "added");

  divElement.innerHTML = `
          <li>${curElem}</li>
          <button class="deleteBtn">Delete</button>
          `;

  mainTodoElem.append(divElement);

  // remove animation class after animation finishes
  setTimeout(() => {
    divElement.classList.remove("added");
  }, 350);
};

// ✅ ADD todo in localstorage + UI
const addTodoList = (e) => {
  e.preventDefault();
  const todoListValue = inputValue.value.trim();
  inputValue.value = "";

  if (todoListValue !== "" && !localTodoLists.includes(todoListValue)) {
    localTodoLists.push(todoListValue);
    localTodoLists = [...new Set(localTodoLists)];

    addTodoListLocalStorage(localTodoLists);
    addTodoDynamicElement(todoListValue);
  }
};

// ✅ SHOW old todos on load
const showTodoList = () => {
  localTodoLists.forEach((curElem) => {
    addTodoDynamicElement(curElem);
  });
};

// ✅ DELETE todo
removeTodoElem = (e) => {
  const todoToRemove = e.target;
  const parentElem = todoToRemove.parentElement;
  parentElem.classList.add("removed");

  setTimeout(() => {
    let todoListContent = todoToRemove.previousElementSibling.innerText;

    localTodoLists = localTodoLists.filter(
      (curTodo) => curTodo !== todoListContent.toLowerCase()
    );

    addTodoListLocalStorage(localTodoLists);
    parentElem.remove();
  }, 250);
};

showTodoList();

mainTodoElem.addEventListener("click", (e) => {
  e.preventDefault();
  if (e.target.classList.contains("deleteBtn")) {
    removeTodoElem(e);
  }
});

document.querySelector(".btn").addEventListener("click", (e) => {
  addTodoList(e);
});
