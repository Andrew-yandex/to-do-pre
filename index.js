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
const templateElement = document.querySelector("#to-do__item-template");
const storageKey = "toDoTasks";

function loadTasks() {
	const savedTasks = localStorage.getItem(storageKey);

	if (savedTasks !== null) {
		try {
			const parsedTasks = JSON.parse(savedTasks);

			if (Array.isArray(parsedTasks)) {
				return parsedTasks.filter(
					(task) => typeof task === "string" && task.trim() !== ""
				);
			}
		} catch {
			return items;
		}
	}

	return items;
}

function createItem(item) {
	const clone = templateElement.content
		.querySelector(".to-do__item")
		.cloneNode(true);
	const textElement = clone.querySelector(".to-do__item-text");
	const deleteButton = clone.querySelector(
		".to-do__item-button_type_delete"
	);
	const duplicateButton = clone.querySelector(
		".to-do__item-button_type_duplicate"
	);
	const editButton = clone.querySelector(".to-do__item-button_type_edit");

	textElement.textContent = item;

	deleteButton.addEventListener("click", () => {
		clone.remove();
		items = getTasksFromDOM();
		saveTasks(items);
	});

	duplicateButton.addEventListener("click", () => {
		const itemName = textElement.textContent;
		const newItem = createItem(itemName);
		listElement.prepend(newItem);
		items = getTasksFromDOM();
		saveTasks(items);
	});

	let previousItemName = item;

	editButton.addEventListener("click", () => {
		previousItemName = textElement.textContent;
		textElement.setAttribute("contenteditable", "true");
		textElement.focus();
	});

	textElement.addEventListener("blur", () => {
		const editedItemName = textElement.textContent.trim();

		if (editedItemName === "") {
			textElement.textContent = previousItemName;
		} else {
			textElement.textContent = editedItemName;
		}

		textElement.setAttribute("contenteditable", "false");
		items = getTasksFromDOM();
		saveTasks(items);
	});

	return clone;
}

function getTasksFromDOM() {
	const itemsNamesElements = listElement.querySelectorAll(".to-do__item-text");
	const tasks = [];

	itemsNamesElements.forEach((itemElement) => {
		tasks.push(itemElement.textContent);
	});

	return tasks;
}

function saveTasks(tasks) {
	localStorage.setItem(storageKey, JSON.stringify(tasks));
}

items = loadTasks();
items.forEach((item) => {
	const taskElement = createItem(item);
	listElement.append(taskElement);
});

formElement.addEventListener("submit", (event) => {
	event.preventDefault();

	const item = inputElement.value.trim();

	if (item === "") {
		return;
	}

	const newItem = createItem(item);
	listElement.prepend(newItem);
	items = getTasksFromDOM();
	saveTasks(items);
	inputElement.value = "";
});
