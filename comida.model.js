const { DataTypes } = require('sequelize');
const sequelize = require('../config/bd.js');
const { timeStamp } = require('node:console');

const comida = sequelize.define(
    'Comida',
    {
        nome:{ type: DataTypes.STRING, },

        preco:{ type:DataTypes.FLOAT, },

    },
    {
        tableName:'Comida',
    }
);

module.exports = comida;


