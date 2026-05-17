class DishUrls {
    constructor() {
        this.baseUrl = 'http://localhost:3000';
    }
    getDishes() { return `${this.baseUrl}/dishes`; }
    getDishById(id) { return `${this.baseUrl}/dishes/${id}`; }
    deleteDishById(id) { return `${this.baseUrl}/dishes/${id}`; }
    updateDishById(id) { return `${this.baseUrl}/dishes/${id}`; }
}

export const dishUrls = new DishUrls();