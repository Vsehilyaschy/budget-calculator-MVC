const budget = [];

function createRecord (formData) {
    // Расчёт ID
    let id = 1;
    if (budget.length > 0) {
        // Последний элемент в массиве
        const lastElement = budget[budget.length - 1];

        // ID последнего элемента
        const lastElID = lastElement.id;

        // Сформировать новый ID = старый + 1
        id = lastElID + 1;
    }

    // Формируем запись
    const record = {
        id: id,
        type: formData.type,
        title: formData.title.trim(),
        value: +formData.value,
    };

    // Добавляем запись в массив
    budget.push(record);
    console.log(budget);

    return record;
}

function deleteRecord (id) {
    const index = budget.findIndex(function (element) {
        if (+id === element.id) {
        return true;
        }
    });

    // Удалить из массива
    budget.splice(index, 1);

    console.log(budget);
}

function calcBudget () {
  // Считаем общий доход
  const totalIncome = budget.reduce(function (total, element) {
    if (element.type === 'inc') {
      return total + element.value;
    } else {
      return total;
    }
  }, 0);

  // Считаем общий расход
  const totalExpense = budget.reduce(function (total, element) {
    if (element.type === 'exp') {
      return total + element.value;
    } else {
      return total;
    }
  }, 0);

  const totalBudget = totalIncome - totalExpense;

  let expensePercents = 0;
  if (totalIncome > 0) {
    expensePercents = Math.round((totalExpense * 100) / totalIncome);
  }

  return {
    totalIncome,
    totalExpense,
    totalBudget,
    expensePercents,
  };
}

function getTestData () {
  const testData = [
    {type: 'inc', title: 'Фриланс', value: 1500},
    {type: 'inc', title: 'Зарплата', value: 2000},
    {type: 'inc', title: 'Бизнес', value: 2000},
    {type: 'inc', title: 'Рента', value: 1000},
    {type: 'exp', title: 'Продукты', value: 300},
    {type: 'exp', title: 'Кафе', value: 200},
    {type: 'exp', title: 'Транспорт', value: 200},
    {type: 'exp', title: 'Квартира', value: 500},
  ];

  function getRandomInt (max) {
    return Math.floor(Math.random() * max);
  }

  const randomIndex = getRandomInt(testData.length);
  return testData[randomIndex];
}

function getMonthYear () {
  const now = new Date();

  const year = now.getFullYear(); // 2025

  const timeFormatter = new Intl.DateTimeFormat('ru-RU', {month: 'long'});
  const month = timeFormatter.format(now);

  return {month, year};
}

export {createRecord, deleteRecord, calcBudget, getTestData, getMonthYear};