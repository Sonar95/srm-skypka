'use strict';

// Portable, temporary workspace. No browser storage or customer records are read.
(function (root) {
  function memoryStorage() {
    const values = new Map();
    return {
      getItem: key => values.get(String(key)) ?? null,
      setItem: (key, value) => { values.set(String(key), String(value)); },
      removeItem: key => { values.delete(String(key)); },
      clear: () => values.clear(),
      key: index => [...values.keys()][index] ?? null,
      get length() { return values.size; }
    };
  }
  const state = {
  "version": 1,
  "branches": [
    {
      "id": "b0",
      "name": "Филиал макета",
      "address": "",
      "org": "Макет CRM",
      "director": "",
      "phone": ""
    }
  ],
  "employees": [
    {
      "id": "admin",
      "name": "Администратор макета",
      "role": "Администратор",
      "login": "preview",
      "permissions": [
        "all"
      ],
      "branches": [
        "b0"
      ],
      "salary": []
    }
  ],
  "accounts": [
    {
      "id": "preview-account",
      "name": "Основной счёт",
      "branch": "b0"
    }
  ],
  "storage": [
    {
      "id": "preview-storage",
      "name": "Склад",
      "branch": "b0"
    }
  ],
  "categories": [
    {
      "id": "mwb9i0jl-p",
      "name": "Ювелирные изделия"
    },
    {
      "id": "mwb9i0jl-q",
      "name": "Телефоны"
    },
    {
      "id": "mwb9i0jl-r",
      "name": "Для автомобиля"
    },
    {
      "id": "mwb9i0jl-s",
      "name": "Компьютеры"
    },
    {
      "id": "mwb9i0jl-t",
      "name": "Ноутбуки и нетбуки"
    },
    {
      "id": "mwb9i0jl-u",
      "name": "Товары для компьютера"
    },
    {
      "id": "mwb9i0jl-v",
      "name": "Планшеты и электронные книги"
    },
    {
      "id": "mwb9i0jl-w",
      "name": "Аудиотехника"
    },
    {
      "id": "mwb9i0jl-x",
      "name": "ТВ и видеотехника"
    },
    {
      "id": "mwb9i0jl-y",
      "name": "Фототехника"
    },
    {
      "id": "mwb9i0jl-z",
      "name": "Техника для дома"
    },
    {
      "id": "mwb9i0jl-10",
      "name": "Техника для кухни"
    },
    {
      "id": "mwb9i0jl-11",
      "name": "Инструмент"
    },
    {
      "id": "mwb9i0jl-12",
      "name": "Антиквариат и коллекционирование"
    },
    {
      "id": "mwb9i0jl-13",
      "name": "Спорт, туризм и отдых"
    },
    {
      "id": "mwb9i0jl-14",
      "name": "Часы"
    },
    {
      "id": "mwb9i0jl-15",
      "name": "Одежда, изделия из кожи и меха"
    },
    {
      "id": "mwb9i0jl-16",
      "name": "Музыкальные инструменты"
    },
    {
      "id": "mwb9i0jl-17",
      "name": "Нарды, шахматы, настольные игры"
    },
    {
      "id": "mwb9i0jl-18",
      "name": "Для детей"
    },
    {
      "id": "mwb9i0jl-19",
      "name": "Автотранспорт"
    }
  ],
  "tariffs": [
    {
      "id": "mwb9i0jl-1a",
      "name": "150 ₽ / день",
      "value": 150
    },
    {
      "id": "mwb9i0jl-1b",
      "name": "500 ₽ / день",
      "value": 500
    },
    {
      "id": "mwb9i0jl-1c",
      "name": "600 ₽ / день",
      "value": 600
    }
  ],
  "tags": [
    {
      "name": "Согласовано",
      "color": "#3168ed"
    },
    {
      "name": "Связаться с клиентом",
      "color": "#9a671e"
    },
    {
      "name": "На витрине",
      "color": "#22825d"
    },
    {
      "name": "Проверить комплект",
      "color": "#8650ac"
    },
    {
      "name": "Постоянный клиент",
      "color": "#3168ed"
    }
  ],
  "rules": {
    "hours": 24,
    "minimum": 1,
    "overdue": true
  },
  "aiSettings": {
    "assistantName": "Мирка",
    "enabled": true,
    "hidden": false
  },
  "aiModels": [],
  "aiEvents": [],
  "aiSelectedModels": {},
  "orderNumberSequence": 0,
  "orderNumberingVersion": 1,
  "clients": [],
  "orders": [],
  "deletedOrders": [],
  "tx": [],
  "transfers": [],
  "journal": [],
  "shifts": [],
  "schedules": [],
  "salaryRuns": [],
  "aiMessages": [],
  "savedOrderFilters": [],
  "fields": [],
  "templates": [],
  "taskBoards": []
};
  const storage = memoryStorage();
  storage.setItem('skupka-demo-v1', JSON.stringify(state));
  root.CRMPreview = Object.freeze({ storage, sessionStorage: memoryStorage() });
})(globalThis);
