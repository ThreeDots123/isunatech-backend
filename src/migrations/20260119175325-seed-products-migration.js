'use strict';

const { v4: uuidv4 } = require('uuid');

const products = [
  {
    id: uuidv4(),
    title: 'Wireless Mouse',
    description:
      'Ergonomic wireless mouse with 2.4GHz connectivity and long battery life',
    price: '29.99',
    stock: 150,
  },
  {
    id: uuidv4(),
    title: 'Mechanical Keyboard',
    description: 'RGB backlit mechanical keyboard with Cherry MX switches',
    price: '129.99',
    stock: 75,
  },
  {
    id: uuidv4(),
    title: 'USB-C Hub',
    description: '7-in-1 USB-C hub with HDMI, USB 3.0, and SD card reader',
    price: '49.99',
    stock: 200,
  },
  {
    id: uuidv4(),
    title: 'Laptop Stand',
    description: 'Adjustable aluminum laptop stand for better ergonomics',
    price: '39.99',
    stock: 120,
  },
  {
    id: uuidv4(),
    title: 'Webcam HD',
    description: '1080p HD webcam with built-in microphone and privacy shutter',
    price: '79.99',
    stock: 90,
  },
  {
    id: uuidv4(),
    title: 'Wireless Headphones',
    description: 'Noise-cancelling wireless headphones with 30-hour battery',
    price: '199.99',
    stock: 60,
  },
  {
    id: uuidv4(),
    title: 'Monitor 27"',
    description: '4K UHD 27-inch monitor with HDR and USB-C connectivity',
    price: '349.99',
    stock: 45,
  },
  {
    id: uuidv4(),
    title: 'SSD 1TB',
    description: 'NVMe SSD 1TB with read speeds up to 3500MB/s',
    price: '89.99',
    stock: 180,
  },
  {
    id: uuidv4(),
    title: 'USB Flash Drive 256GB',
    description: 'High-speed USB 3.2 flash drive with 256GB storage',
    price: '24.99',
    stock: 300,
  },
  {
    id: uuidv4(),
    title: 'Laptop Sleeve',
    description: 'Protective neoprene laptop sleeve for 13-15 inch laptops',
    price: '19.99',
    stock: 250,
  },
  {
    id: uuidv4(),
    title: 'Desk Mat',
    description:
      'Large desk mat with stitched edges and water-resistant surface',
    price: '34.99',
    stock: 140,
  },
  {
    id: uuidv4(),
    title: 'Cable Management Kit',
    description: 'Complete cable management solution with clips and sleeves',
    price: '14.99',
    stock: 220,
  },
  {
    id: uuidv4(),
    title: 'USB-C Cable',
    description:
      'Braided USB-C to USB-C cable, 6ft length, supports fast charging',
    price: '16.99',
    stock: 400,
  },
  {
    id: uuidv4(),
    title: 'Wireless Charger',
    description:
      'Fast wireless charging pad compatible with Qi-enabled devices',
    price: '29.99',
    stock: 160,
  },
  {
    id: uuidv4(),
    title: 'Bluetooth Speaker',
    description:
      'Portable Bluetooth speaker with 360-degree sound and 12-hour battery',
    price: '59.99',
    stock: 110,
  },
  {
    id: uuidv4(),
    title: 'Tablet Stand',
    description: 'Adjustable tablet stand with multiple viewing angles',
    price: '24.99',
    stock: 190,
  },
  {
    id: uuidv4(),
    title: 'Phone Mount',
    description:
      'Car phone mount with magnetic attachment and 360-degree rotation',
    price: '19.99',
    stock: 280,
  },
  {
    id: uuidv4(),
    title: 'Power Bank 20000mAh',
    description: 'High-capacity power bank with fast charging and USB-C port',
    price: '44.99',
    stock: 130,
  },
  {
    id: uuidv4(),
    title: 'HDMI Cable',
    description: 'High-speed HDMI 2.1 cable, 10ft, supports 4K@120Hz',
    price: '18.99',
    stock: 350,
  },
  {
    id: uuidv4(),
    title: 'Ethernet Cable',
    description: 'Cat6 Ethernet cable, 25ft, supports Gigabit speeds',
    price: '12.99',
    stock: 420,
  },
  {
    id: uuidv4(),
    title: 'USB Microphone',
    description: 'Plug-and-play USB condenser microphone with tripod stand',
    price: '69.99',
    stock: 85,
  },
  {
    id: uuidv4(),
    title: 'Ring Light',
    description:
      'LED ring light with adjustable brightness and color temperature',
    price: '39.99',
    stock: 100,
  },
  {
    id: uuidv4(),
    title: 'Laptop Cooling Pad',
    description:
      'USB-powered laptop cooling pad with 5 fans and adjustable height',
    price: '32.99',
    stock: 145,
  },
  {
    id: uuidv4(),
    title: 'USB-C Adapter',
    description: 'USB-C to HDMI and USB 3.0 adapter for laptops and tablets',
    price: '22.99',
    stock: 210,
  },
  {
    id: uuidv4(),
    title: 'Wireless Mouse Pad',
    description: 'Large gaming mouse pad with RGB lighting and smooth surface',
    price: '27.99',
    stock: 175,
  },
  {
    id: uuidv4(),
    title: 'Keyboard Wrist Rest',
    description: 'Ergonomic memory foam wrist rest for comfortable typing',
    price: '15.99',
    stock: 240,
  },
  {
    id: uuidv4(),
    title: 'Monitor Arm',
    description: 'Dual monitor arm mount with gas spring and cable management',
    price: '89.99',
    stock: 70,
  },
  {
    id: uuidv4(),
    title: 'USB Hub',
    description: '4-port USB 3.0 hub with individual power switches',
    price: '19.99',
    stock: 260,
  },
  {
    id: uuidv4(),
    title: 'Laptop Bag',
    description: 'Water-resistant laptop backpack with padded compartment',
    price: '54.99',
    stock: 95,
  },
  {
    id: uuidv4(),
    title: 'Screen Protector',
    description: 'Tempered glass screen protector for laptops and tablets',
    price: '24.99',
    stock: 320,
  },
];

module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.bulkInsert('product', products, {});
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.bulkDelete('product', null, {});
  },
};
