const fs = require('fs');
const path = './data/items.json';

const readData = () => JSON.parse(fs.readFileSync(path));
const writeData = (data) => fs.writeFileSync(path, JSON.stringify(data, null, 2));

exports.getAll = (req, res) => {
    const data = readData();
    res.json(data);
};

exports.getById = (req, res) => {
    const data = readData();
    const item = data.find(i => i.id == req.params.id);

    if (!item) return res.status(404).json({ error: 'No encontrado' });

    res.json(item);
};

exports.create = (req, res) => {
    const { nombre, descripcion } = req.body;

    if (!nombre || !descripcion)
        return res.status(400).json({ error: 'Datos inválidos' });

    const data = readData();

    const newItem = {
        id: Date.now(),
        nombre,
        descripcion
    };
    data.push(newItem);
    writeData(data);

    res.status(201).json(newItem);
};

exports.update = (req, res) => {
    const { nombre, descripcion } = req.body;
    const data = readData();

    const index = data.findIndex(i => i.id == req.params.id);

    if (index === -1)
        return res.status(404).json({ error: 'No encontrado' });

    if (!nombre || !descripcion)
        return res.status(400).json({ error: 'Datos inválidos' });

    data[index] = { ...data[index], nombre, descripcion };

    writeData(data);

    res.json(data[index]);
};

exports.remove = (req, res) => {
    let data = readData();

    const newData = data.filter(i => i.id != req.params.id);

    if (data.length === newData.length)
        return res.status(404).json({ error: 'No encontrado' });

    writeData(newData);

    res.json({ message: 'Eliminado' });
};
