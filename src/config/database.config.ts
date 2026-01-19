import { SequelizeModuleOptions } from '@nestjs/sequelize';
import path from 'path';
import { Product } from '../models/product.entity';

export const dataBaseConfig: SequelizeModuleOptions = {
  dialect: 'sqlite',
  storage: path.join(process.cwd(), 'data.sqlite3'),
  autoLoadModels: false, // We will load the models manually - To test the database Migrations
  synchronize: false,
  models: [Product],
};
