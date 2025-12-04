import {Sequelize} from 'sequelize'

const db = new Sequelize('coreseow_rptosmith', 'root', '', {
    host: '127.0.0.1',
    dialect: 'mysql',
    define: {
        timestamps: false,
        freezeTableName: true
    },
    // logging: false
});

// const db = new Sequelize('coreseow_rptosmith', 'coreseow_coreanos_rptosapp', '^{w4)lP9Wy.!', {
//     host: 'localhost',
//     dialect: 'mysql',
//     define: {
//         timestamps: false,
//         freezeTableName: true
//     },
//     logging: false
// });

export default db;
