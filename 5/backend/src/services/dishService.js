const fileService = require('./fileService');

let dataFilePath;
const init = (filePath) => { dataFilePath = filePath; };

const findAll = (title) => {
    const dishes = fileService.readData(dataFilePath);
    if (title) {
        const query = title.toLowerCase();
        return dishes.filter(dish => 
            dish.title.toLowerCase().includes(query)
        );
    }
    return dishes;
};

const findOne = (id) => {
    const dishes = fileService.readData(dataFilePath);
    return dishes.find(dish => dish.id === id);
};

const removeOne = (id) => {
    const dishes = fileService.readData(dataFilePath);
    const index = dishes.findIndex(dish => dish.id === id);
    if (index === -1) return null;
    const removed = dishes.splice(index, 1)[0];
    fileService.writeData(dataFilePath, dishes);
    return removed;
};

const updateOne = (id, newData) => {
    const dishes = fileService.readData(dataFilePath);
    const index = dishes.findIndex(dish => dish.id === id);
    if (index === -1) return null;
    dishes[index] = { ...dishes[index], ...newData };
    fileService.writeData(dataFilePath, dishes);
    return dishes[index];
};

module.exports = { init, findAll, findOne, removeOne, updateOne };