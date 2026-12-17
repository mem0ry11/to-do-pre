let items = [
  "Сделать проектную работу",
  "Полить цветы",
  "Пройти туториал по Реакту",
  "Сделать фронт для своего проекта",
  "Прогуляться по улице в солнечный день",
  "Помыть посуду",
];

const listElement = document.querySelector(".to-do__list");
const formElement = document.querySelector(".to-do__form");
const inputElement = document.querySelector(".to-do__input");
const template = document.querySelector("#to-do__item-template");
const itemTemplate = template.content.querySelector(".to-do__item");
const storageKey = "tasks";

function loadTasks() {
  const savedTasks = localStorage.getItem(storageKey);
  return savedTasks === null ? items : JSON.parse(savedTasks);
}

function createItem(item) {
  const clone = itemTemplate.cloneNode(true);
  const textElement = clone.querySelector(".to-do__item-text");
  const deleteButton = clone.querySelector(".to-do__item-button_type_delete");
  const duplicateButton = clone.querySelector(".to-do__item-button_type_duplicate");
  const editButton = clone.querySelector(".to-do__item-button_type_edit");

  textElement.textContent = item;

  deleteButton.addEventListener("click", () => {
    clone.remove();
    updateTasks();
  });

  duplicateButton.addEventListener("click", () => {
    addTask(textElement.textContent);
  });

  editButton.addEventListener("click", () => {
    textElement.contentEditable = "true";
    textElement.focus();
  });

  textElement.addEventListener("blur", () => {
    textElement.contentEditable = "false";
    updateTasks();
  });

  return clone;
}

function getTasksFromDOM() {
  const taskTexts = listElement.querySelectorAll(".to-do__item-text");
  const tasks = [];

  taskTexts.forEach((element) => {
    tasks.push(element.textContent);
  });

  return tasks;
}

function saveTasks(tasks) {
  localStorage.setItem(storageKey, JSON.stringify(tasks));
}

function updateTasks() {
  items = getTasksFromDOM();
  saveTasks(items);
}

function addTask(text) {
  listElement.prepend(createItem(text));
  updateTasks();
}

formElement.addEventListener("submit", (event) => {
  event.preventDefault();
  const task = inputElement.value.trim();
  if (!task) {
    return;
  }

  addTask(task);
  inputElement.value = "";
});

items = loadTasks();
items.forEach((item) => {
  listElement.append(createItem(item));
});

