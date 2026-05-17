import { DishCardComponent } from "../../components/dish-card/index.js";
import { DishDetailPage } from "../dish-detail/index.js";

export class MainDishPage {
    constructor(parent) {
        this.parent = parent;
    }

    // Задание 2.4: возвращает элементы из arr1, которых нет в arr2
    diff(arr1, arr2) {
        const excludedIds = new Set(arr2.map(dish => dish.id));
        const result = [];
        let i = 0;
        do {
            const dish = arr1[i];
            if (!excludedIds.has(dish.id)) {
                result.push(dish);
            }
            i++;
        } while (i < arr1.length);
        return result;
    }

    get pageDishRoot() {
        return document.getElementById('main-dish-page');
    }

    get pageNotMatchedRoot() {
        return document.getElementById('not-matched-dish-page');
    }

    getDishHTML() {
        return `
            <div class="mb-4 d-flex gap-2">
                <input 
                    id="dish-search" 
                    type="text" 
                    class="form-control" 
                    placeholder="Поиск по названию..."
                    style="border-radius: 50px; border: 1px solid #ddd; padding: 12px 20px; font-family: Montserrat, sans-serif; font-size: 14px;"
                >
                <button id="search-btn" class="btn btn-red-custom px-4">Найти</button>
            </div>
            <div id="main-dish-page" class="row"></div>
            <div id="not-matched-section" class="d-none">
                <p class="fw-bold mt-4 mb-3" style="font-size: 13px; text-transform: uppercase; letter-spacing: 1px; color: #999;">Остальные услуги</p>
                <div id="not-matched-dish-page" class="row"></div>
            </div>
        `;
    }

    getDishData() {
        return [
            { id: 1, src: "https://plus.unsplash.com/premium_photo-1664391762371-ed00e19ddc7a?q=80&w=763&auto=format&fit=crop", title: "Бургер Классический", chef: "Иван Петров", description: "Сочная котлета, свежие овощи, фирменный соус.", tags: ["#БУРГЕР", "#ХИТ"] },
            { id: 2, src: "https://images.unsplash.com/photo-1612927601601-6638404737ce?q=80&w=500&auto=format&fit=crop", title: "Лапша Удон WOK", chef: "Олег Тиньков", description: "Куриное филе, овощи, соус терияки, кунжут.", tags: ["#КУРИЦА", "#ОСТРОЕ"] },
            { id: 3, src: "https://images.unsplash.com/photo-1544726982-b414d58fabaa?q=80&w=687&auto=format&fit=crop", title: "Блин Сытный", chef: "Мария Ветрова", description: "Фирменный блин с ветчиной, сыром и сливочным соусом.", tags: ["#БЛИНЫ", "#ЗАВТРАК"] },
            { id: 4, src: "https://images.unsplash.com/photo-1563174573-62b036d41ba0?q=80&w=669&auto=format&fit=crop", title: "Сырники Домашние", chef: "Мария Ветрова", description: "Сырники из фермерского творога со сметаной и джемом.", tags: ["#ДЕСЕРТ", "#ТВОРОГ"] },
            { id: 5, src: "https://plus.unsplash.com/premium_photo-1669631647044-3201d7f737ea?q=80&w=764&auto=format&fit=crop", title: "Суп-пюре Грибной", chef: "Анна Смирнова", description: "Нежный крем-суп из шампиньонов с хрустящими гренками.", tags: ["#СУП", "#ВЕГЕТАРИАНСКОЕ"] },
            { id: 6, src: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?q=80&w=500&auto=format&fit=crop", title: "Пицца Маргарита", chef: "Анна Смирнова", description: "Тонкое тесто, томатный соус, моцарелла, базилик.", tags: ["#ВЕГЕТАРИАНСКОЕ", "#ХИТ"] }
        ];
    }

    renderCards(dishes, container) {
        container.innerHTML = '';
        if (!dishes || dishes.length === 0) {
            container.innerHTML = '<div class="col-12 text-center py-5 text-muted"><p style="font-size: 16px;">Услуги не найдены</p></div>';
            return;
        }
        dishes.forEach((dishItem) => {
            const dishCard = new DishCardComponent(container);
            dishCard.renderDishCard(dishItem, this.clickDishCard.bind(this));
        });
    }

    clickDishCard(e) {
        const dishId = e.target.dataset.dishId;
        const dishDetailPage = new DishDetailPage(this.parent, dishId);
        dishDetailPage.renderDishPage();
        document.getElementById('dish-home-btn').classList.remove('d-none');
    }

    renderDishPage() {
        this.parent.innerHTML = '';
        const html = this.getDishHTML();
        this.parent.insertAdjacentHTML('beforeend', html);

        this.renderCards(this.getDishData(), this.pageDishRoot);

        document.getElementById('search-btn').addEventListener('click', () => {
            const query = document.getElementById('dish-search').value.trim();
            const notMatchedSection = document.getElementById('not-matched-section');
            const allDishes = this.getDishData();

            if (!query) {
                this.renderCards(allDishes, this.pageDishRoot);
                notMatchedSection.classList.add('d-none');
                return;
            }

            const matched = allDishes.filter(dish =>
                dish.title.toLowerCase().includes(query.toLowerCase())
            );
            const notMatched = this.diff(allDishes, matched);

            this.renderCards(matched, this.pageDishRoot);

            if (notMatched.length > 0) {
                notMatchedSection.classList.remove('d-none');
                this.renderCards(notMatched, this.pageNotMatchedRoot);
            } else {
                notMatchedSection.classList.add('d-none');
            }
        });
    }
}