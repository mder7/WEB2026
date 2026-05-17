import { DishDetailComponent } from "../../components/dish-detail/index.js";

export class DishDetailPage {
    constructor(parent, id) {
        this.parent = parent;
        this.id = id;
    }

    getDishData() {
        const dishes = [
            { id: 1, src: "https://plus.unsplash.com/premium_photo-1664391762371-ed00e19ddc7a?q=80&w=763&auto=format&fit=crop", title: "Бургер Классический", chef: "Иван Петров", description: "Сочная котлета, свежие овощи, фирменный соус.", tags: ["#БУРГЕР", "#ХИТ"] },
            { id: 2, src: "https://images.unsplash.com/photo-1612927601601-6638404737ce?q=80&w=500&auto=format&fit=crop", title: "Лапша Удон WOK", chef: "Олег Тиньков", description: "Куриное филе, овощи, соус терияки, кунжут.", tags: ["#КУРИЦА", "#ОСТРОЕ"] },
            { id: 3, src: "https://images.unsplash.com/photo-1544726982-b414d58fabaa?q=80&w=687&auto=format&fit=crop", title: "Блин Сытный", chef: "Мария Ветрова", description: "Фирменный блин с ветчиной, сыром и сливочным соусом.", tags: ["#БЛИНЫ", "#ЗАВТРАК"] },
            { id: 4, src: "https://images.unsplash.com/photo-1563174573-62b036d41ba0?q=80&w=669&auto=format&fit=crop", title: "Сырники Домашние", chef: "Мария Ветрова", description: "Сырники из фермерского творога со сметаной и джемом.", tags: ["#ДЕСЕРТ", "#ТВОРОГ"] },
            { id: 5, src: "https://plus.unsplash.com/premium_photo-1669631647044-3201d7f737ea?q=80&w=764&auto=format&fit=crop", title: "Суп-пюре Грибной", chef: "Анна Смирнова", description: "Нежный крем-суп из шампиньонов с хрустящими гренками.", tags: ["#СУП", "#ВЕГЕТАРИАНСКОЕ"] },
            { id: 6, src: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?q=80&w=500&auto=format&fit=crop", title: "Пицца Маргарита", chef: "Анна Смирнова", description: "Тонкое тесто, томатный соус, моцарелла, базилик.", tags: ["#ВЕГЕТАРИАНСКОЕ", "#ХИТ"] }
        ];
        return dishes.find(dish => dish.id == this.id);
    }

    get pageDishRoot() { return document.getElementById('dish-detail-page'); }
    getDishHTML() { return `<div id="dish-detail-page" class="container mt-4"></div>`; }

    renderDishPage() {
        this.parent.innerHTML = '';
        const html = this.getDishHTML();
        this.parent.insertAdjacentHTML('beforeend', html);

        const data = this.getDishData();
        const dishDetail = new DishDetailComponent(this.pageDishRoot);
        dishDetail.renderDishDetail(data);
    }
}