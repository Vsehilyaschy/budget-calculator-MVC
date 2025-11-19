import * as model from './model.js'
import * as view from './view.js'

// Старт
init();

// Functions - раздел с функциями
function init () {
  displayMonth ();
  insertTestData ();
  view.renderBudget(model.calcBudget());
  addEventListeners();
}

function addEventListeners () {
  view.elements.form.addEventListener('submit', createRecord);

  document.body.addEventListener('click', function (event) {
    // Кнопка удалить
    if (event.target.closest('button.item__remove')) {
      deleteRecord(event);
    }
  })
}

function createRecord (event) {
  event.preventDefault();
  
  // Проверяем форму на пустые поля
  const checkResult = view.checkEmptyFields();
  if (checkResult === false) {
    return;
  }

  const formData = view.getFromData();
  const record = model.createRecord(formData);
  view.renderRecord(record);

  // Посчитать бюджет
  view.renderBudget(model.calcBudget());
  view.clearForm ();
  insertTestData ();
}

function deleteRecord (event) {
  const id = view.removeRecord(event);
  model.deleteRecord(id);
  // Посчитать бюджет
  view.renderBudget(model.calcBudget());
}

function insertTestData () {
  const randomData = model.getTestData();
  view.renderTestData(randomData);
}

function displayMonth () {
  const monthYear = model.getMonthYear();
  view.renderMonth(monthYear.month, monthYear.year);
}