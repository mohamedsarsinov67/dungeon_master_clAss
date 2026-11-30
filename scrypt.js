const mess = document.getElementById(`mess`)
const Free = document.getElementById("FreePlace")
const category = document.getElementById(`category`)
const workshops = [
    { id: 1, title: "Скетчинг", category: "Творчество", places: 3, description: "Нарисуем городской пейзаж маркерами." },
    { id: 2, title: "Керамика", category: "Творчество", places: 0, description: "Сделаем небольшую чашку из глины." },
    { id: 3, title: "Робототехника", category: "Техника", places: 4, description: "Соберём робота, который объезжает препятствия." },
    { id: 4, title: "3D-печать", category: "Техника", places: 0, description: "Подготовим модель и посмотрим, как её печатает принтер." },
    { id: 5, title: "Леттеринг", category: "Творчество", places: 2, description: "Сделаем открытку с надписью от руки." }
];
function renderclASS() {
    mess.innerHTML = ""

    if (Free) {
        const NewFreePlace = workshops.filter((pr) => {
            return pr.places > 0
        })
    }
    else if (category.value = 0) {
        const NewFreePlace = workshops.filter((pr) => {
            return pr.category ==="Творчество"
        })
    }
    else if (category.value = 1) {
        const NewFreePlace = workshops.filter((pr) => {
            return pr.category ====
        })
    }

    workshops.forEach((el) => {
        const li = document.createElement('li')
        li.textContent = `мастер клASS: ${el.title}, категория: ${el.category}, количество место: ${el.places}, описание: ${el.description} `
        mess.append(li)
    })
}
renderclASS()