import { DishDetailComponent } from "../../components/dish-detail/index.js";
import { ajax } from "../../modules/ajax.js";
import { dishUrls } from "../../modules/urls.js";

export class DishDetailPage {
    constructor(parent, id) {
        this.parent = parent;
        this.id = id;
    }

    // Задание 3.8: решение 1 — через переворот строки
    isPalindromReverse(str) {
        const cleaned = str.toLowerCase().replace(/[^а-яёa-z0-9]/gi, '');
        return cleaned === cleaned.split('').reverse().join('');
    }

    // Задание 3.8: решение 2 — через два указателя
    isPalindromTwoPointers(str) {
        const cleaned = str.toLowerCase().replace(/[^а-яёa-z0-9]/gi, '');
        let left = 0;
        let right = cleaned.length - 1;
        do {
            if (cleaned[left] !== cleaned[right]) return false;
            left++;
            right--;
        } while (left < right);
        return true;
    }

    get pageDishRoot() { return document.getElementById('dish-detail-page'); }
    getDishHTML() { return `<div id="dish-detail-page" class="container mt-4"></div>`; }

    renderDishPage() {
        this.parent.innerHTML = '';
        const html = this.getDishHTML();
        this.parent.insertAdjacentHTML('beforeend', html);

        ajax.get(dishUrls.getDishById(this.id), (data) => {
            if (data) {
                data.palindromResult = {
                    isSolution1: this.isPalindromReverse(data.title),
                    isSolution2: this.isPalindromTwoPointers(data.title)
                };
                const dishDetail = new DishDetailComponent(this.pageDishRoot);
                dishDetail.renderDishDetail(data);
            }
        });
    }
}