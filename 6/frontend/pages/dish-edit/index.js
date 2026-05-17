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
                    <div class="d-flex justify-content-center gap-3">
                        <button class="btn btn-red-custom px-4 py-2" id="btn-save">Сохранить</button>
                    </div>
                    <div id="save-status" class="text-center mt-3 fw-bold" style="min-height: 24px; font-size: 14px; transition: opacity 0.4s ease; opacity: 0;"></div>
                </div>
            </div>
        `;
    }

    renderDishPage() {
        this.parent.innerHTML = '';
        ajax.get(dishUrls.getDishById(this.id), (data) => {
            if (data) {
                this.parent.insertAdjacentHTML('beforeend', this.getDishHTML(data));

                const statusBox = document.getElementById('save-status');
                let timeoutId;

                const showMessage = (text, colorClass) => {
                    clearTimeout(timeoutId);
                    statusBox.textContent = text;
                    statusBox.className = `text-center mt-3 fw-bold text-${colorClass}`;
                    statusBox.style.opacity = '1';
                    timeoutId = setTimeout(() => {
                        statusBox.style.opacity = '0';
                    }, 3000);
                };

                document.getElementById('btn-save').addEventListener('click', () => {
                    const updatedData = {
                        title: document.getElementById('edit-title').value,
                        chef: document.getElementById('edit-chef').value,
                        description: document.getElementById('edit-description').value,
                        tags: document.getElementById('edit-tags').value.split(' ').filter(t => t),
                        src: document.getElementById('edit-src').value
                    };

                    ajax.patch(dishUrls.updateDishById(this.id), updatedData, (data, status) => {
                        if (status === 200) {
                            showMessage('✓ Услуга успешно сохранена!', 'success');
                        } else {
                            showMessage('✗ Ошибка при сохранении', 'danger');
                        }
                    });
                });
            }
        });
    }
}