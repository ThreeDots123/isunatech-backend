import {
  Column,
  Table,
  Model,
  DataType,
  BeforeCreate,
} from 'sequelize-typescript';
import { v4 as uuidv4 } from 'uuid';
import { ApiProperty } from '@nestjs/swagger';

@Table({
  tableName: 'product',
  timestamps: true,
  paranoid: true, // Enable soft delete
  defaultScope: {
    attributes: {
      exclude: ['deletedAt'],
    },
  },
})
export class Product extends Model<Product> {
  @ApiProperty({
    description: 'Product ID (UUID)',
    example: '123e4567-e89b-12d3-a456-426614174000',
  })
  declare id: string;

  @ApiProperty({
    description: 'Product title',
    example: 'Wireless Mouse',
  })
  @Column({
    type: DataType.STRING,
    allowNull: false,
  })
  title: string;

  @ApiProperty({
    description: 'Product description',
    example: 'Ergonomic wireless mouse with 2.4GHz connectivity',
  })
  @Column({
    type: DataType.STRING,
    allowNull: false,
  })
  description: string;

  @ApiProperty({
    description: 'Product price',
    example: '29.99',
  })
  @Column({
    type: DataType.DECIMAL(10, 2),
    allowNull: false,
  })
  price: string;

  @ApiProperty({
    description: 'Product stock quantity',
    example: 100,
  })
  @Column({
    type: DataType.INTEGER,
    allowNull: false,
  })
  stock: number;

  @ApiProperty({
    description: 'Product creation date',
    example: '2024-01-19T16:34:01.000Z',
  })
  declare createdAt: Date;

  @ApiProperty({
    description: 'Product last update date',
    example: '2024-01-19T16:34:01.000Z',
  })
  declare updatedAt: Date;

  declare deletedAt: Date | null;

  // CreatedAt, UpdatedAt and DeletedAt are automatically managed by the database

  //Before creating the record and inserting it into the table add uuid into the id column
  @BeforeCreate
  static generateUUID(instance: Product) {
    if (!instance.id) {
      instance.id = uuidv4();
    }
  }
}
