export class DishCardComponent {
    constructor(parent) {
        this.parent = parent;
    }

    getDishHTML(dishData) {
        return (
            `
                <div class="col-md-4 mb-5">
                    <div class="card h-100 border-0 shadow-sm" style="border-radius: 8px; overflow: hidden; background: white;">
                        <div style="background: white; text-align: center;">
                            <img src="${dishData.src}" alt="Фото блюда" style="height: 280px; object-fit: contain; mix-blend-mode: multiply; padding: 20px;">
                        </div>
                        <div class="card-body text-center p-4 bg-white">
                            <p class="text-brand-red fw-bold mb-2" style="font-size: 11px; letter-spacing: 1px;">
                                ${dishData.tags.join(' ')}
                            </p>
                            <h4 class="card-title font-serif mb-2">${dishData.title}</h4>
                            <p class="card-text text-muted mb-4" style="font-size: 14px;">Повар: ${dishData.chef}</p>
                            <div class="d-flex justify-content-center gap-2">
                                <button type="button" class="btn btn-red-custom px-4 py-2" data-bs-toggle="popover" data-bs-title="Описание услуги" data-bs-content="${dishData.description}">Инфо</button>
                                <button class="btn btn-outline-custom px-4 py-2" id="click-dish-${dishData.id}" data-dish-id="${dishData.id}">Подробнее</button>
                            </div>
                        </div>
                    </div>
                </div>
            `
        );
    }

    addDishListeners(dishData, listener) {
        document.getElementById(`click-dish-${dishData.id}`).addEventListener("click", listener);

        const popoverTriggerList = this.parent.querySelectorAll('[data-bs-toggle="popover"]');
        [...popoverTriggerList].forEach(popoverTriggerEl => new bootstrap.Popover(popoverTriggerEl));

        document.addEventListener('click', (e) => {
            if (!e.target.closest('[data-bs-toggle="popover"]')) {
                [...popoverTriggerList].forEach(el => {
                    const popover = bootstrap.Popover.getInstance(el);
                    if (popover) popover.hide();
                });
            }
        });
    }

    renderDishCard(dishData, listener) {
        const html = this.getDishHTML(dishData);
        this.parent.insertAdjacentHTML('beforeend', html);
        this.addDishListeners(dishData, listener);
    }
}