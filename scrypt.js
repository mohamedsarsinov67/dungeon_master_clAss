const mess = document.getElementById(`mess`)
const Free = document.getElementById("FreePlace")
const category = document.getElementById(`category`)
const details = document.getElementById(`details`)
const nameEl = document.getElementById(`name`)
const ShowName = document.getElementById(`ShowName`)
const search = document.getElementById(`search`)
let Filter = []
const workshops = [
    { id: 1, title: "Скетчинг", category: "Творчество", places: 3, description: "Нарисуем городской пейзаж маркерами." },
    { id: 2, title: "Керамика", category: "Творчество", places: 0, description: "Сделаем небольшую чашку из глины." },
    { id: 3, title: "Робототехника", category: "Техника", places: 4, description: "Соберём робота, который объезжает препятствия." },
    { id: 4, title: "3D-печать", category: "Техника", places: 0, description: "Подготовим модель и посмотрим, как её печатает принтер." },
    { id: 5, title: "Леттеринг", category: "Творчество", places: 2, description: "Сделаем открытку с надписью от руки." }
];


function renderclASS() {
    mess.innerHTML = ""
    Filter = workshops.filter((product) => {
        const byCategory = product.category === category.value || category.value === "";
        const bySearch = product.title.toLowerCase().includes(search.value.toLowerCase());
        const byFree = !Free.checked || product.places > 0;
        return byCategory && bySearch && byFree;
    });


    Filter.forEach((el) => {
        if (Free.checked) {
            if (el.places === 0) {
                return
            }
        }
        const li = document.createElement(`li`)
        const button = document.createElement(`button`)
        button.addEventListener('click', () => {
            const found = workshops.find((p) => {
                return p.id === el.id
            });
            details.textContent = `Название: ${found.title}. Описание: ${found.description}`;
        });

        li.textContent = `название ${el.title},категория  ${el.category},кол-во ${el.places},описание ${el.description}`
        button.textContent = "Поподробнее"
        li.append(button)
        mess.append(li)
    })

}
function SN() {
    ShowName.textContent = ""
    if (Filter.length === 0) {
        ShowName.textContent = "ничего нету"
        return
    }
    const DM = document.createElement('li');
    const titles = Filter.map((sc) => sc.title);
    DM.textContent = titles.join(', ');
    ShowName.append(DM);
}
Free.addEventListener('change', renderclASS);
nameEl.addEventListener(`click`, SN);
category.addEventListener(`change`, renderclASS);
search.addEventListener(`input`, renderclASS);

renderclASS();
SN();