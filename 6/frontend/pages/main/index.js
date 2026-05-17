import { DishCardComponent } from "../../components/dish-card/index.js";
import { DishDetailPage } from "../dish-detail/index.js";
import { ajax } from "../../modules/ajax.js";
import { dishUrls } from "../../modules/urls.js";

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

    renderCards(dishes, container) {
        container.innerHTML = '';
        if (!dishes || dishes.length === 0) {
            container.innerHTML = `
                <div class="col-12 text-center py-5 text-muted">
                    <p style="font-size: 16px;">Услуги не найдены</p>
                </div>
            `;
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

        ajax.get(dishUrls.getDishes(), (data) => {
            this.renderCards(data || [], this.pageDishRoot);
        });

        // Поиск только по кнопке (замечание препода)
        document.getElementById('search-btn').addEventListener('click', () => {
            const query = document.getElementById('dish-search').value.trim();
            const notMatchedSection = document.getElementById('not-matched-section');

            if (!query) {
                ajax.get(dishUrls.getDishes(), (data) => {
                    this.renderCards(data || [], this.pageDishRoot);
                    notMatchedSection.classList.add('d-none');
                });
                return;
            }

            const url = `${dishUrls.getDishes()}?title=${encodeURIComponent(query)}`;

            ajax.get(url, (matched) => {
                ajax.get(dishUrls.getDishes(), (allData) => {
                    const notMatched = this.diff(allData || [], matched || []);
                    this.renderCards(matched || [], this.pageDishRoot);
                    if (notMatched.length > 0) {
                        notMatchedSection.classList.remove('d-none');
                        this.renderCards(notMatched, this.pageNotMatchedRoot);
                    } else {
                        notMatchedSection.classList.add('d-none');
                    }
                });
            });
        });
    }
}