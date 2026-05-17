import { ajax } from "../../modules/ajax.js";
import { dishUrls } from "../../modules/urls.js";

export class DishDetailComponent {
    constructor(parent) {
        this.parent = parent;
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

    getDishHTML(dishData) {
        const isPalindrom = this.isPalindromReverse(dishData.title);

        return (
            `
                <div class="container-fluid px-0">
                    <div class="text-center mb-5 mt-3">
                        <p class="text-brand-red fw-bold mb-2" style="font-size: 14px; letter-spacing: 2px;">
                            ${dishData.tags.join(' ')}
                        </p>
                        <h1 class="font-serif display-5 mb-3">${dishData.title}</h1>
                        <p class="text-muted mb-4 fs-5">${dishData.description}</p>
                        
                        <div class="d-flex justify-content-center gap-3">
                            <button class="btn btn-outline-custom px-4 py-2" id="btn-edit-${dishData.id}">Редактировать</button>
                            <button class="btn btn-outline-custom px-4 py-2" id="btn-copy-${dishData.id}">Копировать</button>
                            <button class="btn btn-red-custom px-4 py-2" id="btn-delete-${dishData.id}">Удалить</button>
                        </div>

                        <div id="action-status-${dishData.id}" class="mt-3 fw-bold" style="min-height: 24px; font-size: 14px; transition: opacity 0.4s ease; opacity: 0;"></div>
                    </div>

                    <div class="card border-0 shadow-sm" style="border-radius: 12px; background: white;">
                        <div class="row g-0 align-items-center">
                            <div class="col-md-6 text-center p-4">
                                <img src="${dishData.src}" class="img-fluid mb-3" style="max-height: 280px; object-fit: contain; mix-blend-mode: multiply;" alt="Блюдо">
                                <p class="text-muted mb-1" style="font-size: 11px; text-transform: uppercase; letter-spacing: 1px;">3D модель блюда</p>
                                <canvas id="three-canvas" style="width: 100%; height: 250px; border-radius: 8px; background: #f5f5f5;"></canvas>
                            </div>
                            
                            <div class="col-md-6 p-5">
                                <div class="d-flex justify-content-between align-items-center mb-4">
                                    <h5 class="font-serif mb-0" style="font-size: 22px;">ДЕТАЛИ УСЛУГИ</h5>
                                </div>

                                <table class="table table-borderless" style="font-size: 14px;">
                                    <thead class="border-bottom text-muted" style="font-size: 12px; text-transform: uppercase;">
                                        <tr>
                                            <th>Критерий</th>
                                            <th class="text-end">Значение</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        <tr class="border-bottom">
                                            <td class="py-3">Ответственный повар</td>
                                            <td class="text-end py-3 fw-bold">${dishData.chef}</td>
                                        </tr>
                                        <tr class="border-bottom">
                                            <td class="py-3">Время выполнения</td>
                                            <td class="text-end py-3 fw-bold">15-20 мин.</td>
                                        </tr>
                                        <tr class="border-bottom">
                                            <td class="py-3">Сложность приготовления</td>
                                            <td class="text-end py-3 fw-bold">Высокая</td>
                                        </tr>
                                    </tbody>
                                </table>

                                <p class="text-muted mt-4" style="font-size: 11px;">*внешний вид готового блюда может отличаться от изображения</p>

                                <div class="mt-3 p-3" style="background: #fafafa; border-radius: 8px; font-size: 13px;">
                                    <p class="mb-1 fw-bold" style="font-size: 12px; text-transform: uppercase; letter-spacing: 1px;">Анализ названия</p>
                                    <p class="mb-0 text-muted">
                                        Является ли «${dishData.title}» палиндромом?
                                        ${isPalindrom
                                            ? '<span class="fw-bold" style="color: #c8102e;">Да! 🔄</span>'
                                            : '<span class="text-muted">Нет</span>'}
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            `
        );
    }

    async initThreeJS() {
        const THREE = await import('three');
        const { GLTFLoader } = await import('three/examples/jsm/loaders/GLTFLoader.js');
        const { OrbitControls } = await import('three/examples/jsm/controls/OrbitControls.js');

        const canvas = document.getElementById('three-canvas');
        if (!canvas) return;

        const width = canvas.offsetWidth || 400;
        const height = 250;

        const scene = new THREE.Scene();
        scene.background = new THREE.Color(0xf5f5f5);

        const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
        camera.position.set(0, 1.5, 3);

        const renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
        renderer.setSize(width, height);
        renderer.setPixelRatio(window.devicePixelRatio);

        const ambientLight = new THREE.AmbientLight(0xffffff, 1.5);
        scene.add(ambientLight);
        const dirLight = new THREE.DirectionalLight(0xffffff, 2);
        dirLight.position.set(5, 5, 5);
        scene.add(dirLight);

        const controls = new OrbitControls(camera, renderer.domElement);
        controls.enableDamping = true;

        const loader = new GLTFLoader();
        loader.load(
            'models/Burger.glb',
            (gltf) => {
                const model = gltf.scene;
                const box = new THREE.Box3().setFromObject(model);
                const center = box.getCenter(new THREE.Vector3());
                model.position.sub(center);
                const size = box.getSize(new THREE.Vector3());
                const maxDim = Math.max(size.x, size.y, size.z);
                model.scale.setScalar(2 / maxDim);
                scene.add(model);
            },
            undefined,
            (error) => { console.error('Ошибка загрузки модели:', error); }
        );

        const animate = () => {
            requestAnimationFrame(animate);
            controls.update();
            renderer.render(scene, camera);
        };
        animate();
    }

    renderDishDetail(dishData) {
        const html = this.getDishHTML(dishData);
        this.parent.insertAdjacentHTML('beforeend', html);
        this.initThreeJS();

        const statusBox = document.getElementById(`action-status-${dishData.id}`);
        let timeoutId;

        const showMessage = (text, colorClass) => {
            clearTimeout(timeoutId);
            statusBox.textContent = text;
            statusBox.className = `mt-3 fw-bold text-${colorClass}`;
            statusBox.style.opacity = '1';
            timeoutId = setTimeout(() => {
                statusBox.style.opacity = '0';
            }, 3000);
        };

        document.getElementById(`btn-edit-${dishData.id}`).addEventListener('click', () => {
            import("../../pages/dish-edit/index.js").then(({ DishEditPage }) => {
                const editPage = new DishEditPage(this.parent.closest('#root'), dishData.id);
                editPage.renderDishPage();
                document.getElementById('dish-home-btn').classList.remove('d-none');
            });
        });

        document.getElementById(`btn-copy-${dishData.id}`).addEventListener('click', () => {
            showMessage('✓ Подготовка к копированию услуги...', 'success');
        });

        document.getElementById(`btn-delete-${dishData.id}`).addEventListener('click', () => {
            showMessage('⚠ Подготовка к удалению услуги...', 'danger');
            ajax.delete(dishUrls.deleteDishById(dishData.id), (data, status) => {
                if (status === 200) {
                    showMessage('✓ Услуга успешно удалена!', 'success');
                } else {
                    showMessage('✗ Ошибка при удалении', 'danger');
                }
            });
        });
    }
}