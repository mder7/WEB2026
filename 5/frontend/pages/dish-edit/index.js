import { ajax } from "../../modules/ajax.js";
import { dishUrls } from "../../modules/urls.js";

export class DishEditPage {
    constructor(parent, id) {
        this.parent = parent;
        this.id = id;
    }

    get pageRoot() { return document.getElementById('dish-edit-page'); }

    getDishHTML(dishData) {
        return `
            <div id="dish-edit-page" class="container mt-4">
                <h2 class="font-serif mb-4 text-center">РЕДАКТИРОВАНИЕ УСЛУГИ</h2>
                <div class="card border-0 shadow-sm p-5" style="border-radius: 12px; max-width: 600px; margin: 0 auto;">
                    <div class="mb-3">
                        <label class="form-label fw-bold">Название</label>
                        <input type="text" id="edit-title" class="form-control" value="${dishData.title}">
                    </div>
                    <div class="mb-3">
                        <label class="form-label fw-bold">Повар</label>
                        <input type="text" id="edit-chef" class="form-control" value="${dishData.chef}">
                    </div>
                    <div class="mb-3">
                        <label class="form-label fw-bold">Описание</label>
                        <textarea id="edit-description" class="form-control" rows="3">${dishData.description}</textarea>
                    </div>
                    <div class="mb-3">
                        <label class="form-label fw-bold">Теги (через пробел)</label>
                        <input type="text" id="edit-tags" class="form-control" value="${dishData.tags.join(' ')}">
                    </div>
                    <div class="mb-4">
                        <label class="form-label fw-bold">Ссылка на картинку</label>
                        <input type="text" id="edit-src" class="form-control" value="${dishData.src}">
                    </div>
                </div>
            </div>
        `;
    }

    renderDishPage() {
        this.parent.innerHTML = '';
        ajax.get(dishUrls.getDishById(this.id), (data) => {
            if (data) {
                this.parent.insertAdjacentHTML('beforeend', this.getDishHTML(data));
            }
        });
    }
}