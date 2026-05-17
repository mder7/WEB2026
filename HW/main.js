import { MainDishPage } from "./pages/main/index.js";

const root = document.getElementById('root');
const mainDishPage = new MainDishPage(root);

mainDishPage.renderDishPage();

const dishHomeBtn = document.getElementById('dish-home-btn');
dishHomeBtn.addEventListener('click', () => {
    mainDishPage.renderDishPage();
    dishHomeBtn.classList.add('d-none');
});