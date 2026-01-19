const path = require('path');

module.exports = {
  development: {
    dialect: 'sqlite',
    storage: path.join(process.cwd(), 'data.sqlite3'),
    logging: false,
  },
  production: {
    dialect: 'sqlite',
    storage: path.join(process.cwd(), 'data.sqlite3'),
    logging: false,
  },
};
