// Seeds the database using the same mysql2 connection the app uses,
// which correctly handles UTF-8 emoji (avoids Windows MySQL CLI encoding issues).
// Run with: npm run seed
require('dotenv').config();
const { pool } = require('../config/db');

const hotels = [
  ['Grand Plaza Hotel', 'New York', 4.7, 320, 150.00, '🏨', JSON.stringify(['WiFi', 'Pool', 'Gym', 'Spa']), 'Luxury hotel in the heart of New York City.'],
  ['Beach Paradise Resort', 'Miami', 4.5, 210, 120.00, '🏖️', JSON.stringify(['WiFi', 'Pool', 'Beach Access', 'Bar']), 'Relaxing beachfront resort with ocean views.'],
  ['Mountain Peak Lodge', 'Colorado', 4.8, 150, 180.00, '⛰️', JSON.stringify(['WiFi', 'Fireplace', 'Hiking Trails', 'Spa']), 'Cozy mountain lodge surrounded by nature.'],
  ['Downtown City Center', 'Los Angeles', 4.4, 275, 130.00, '🏙️', JSON.stringify(['WiFi', 'Gym', 'Business Center']), 'Modern hotel in the middle of downtown LA.']
];

const foodItems = [
  ['Grilled Salmon', 'Main', 24.99, 'Fresh salmon grilled to perfection.', '20 mins'],
  ['Caesar Salad', 'Salad', 12.99, 'Crisp romaine with classic Caesar dressing.', '10 mins'],
  ['Beef Steak', 'Main', 28.99, 'Premium cut steak cooked to order.', '25 mins'],
  ['Margherita Pizza', 'Pizza', 15.99, 'Classic pizza with fresh mozzarella and basil.', '15 mins'],
  ['Chicken Pasta', 'Pasta', 16.99, 'Creamy pasta with grilled chicken.', '18 mins'],
  ['Spring Rolls', 'Appetizer', 8.99, 'Crispy vegetable spring rolls.', '10 mins']
];

const drinks = [
  ['Fresh Orange Juice', 'Juice', 4.99, 'Freshly squeezed orange juice.', '350ml'],
  ['Cola', 'Soda', 3.99, 'Chilled classic cola.', '330ml'],
  ['Iced Tea', 'Tea', 4.49, 'Refreshing iced tea.', '400ml'],
  ['Mango Smoothie', 'Juice', 6.99, 'Thick and creamy mango smoothie.', '400ml'],
  ['Lemonade', 'Soda', 5.49, 'Fresh squeezed lemonade.', '350ml'],
  ['Water', 'Water', 1.99, 'Bottled still water.', '500ml']
];

async function seed() {
  try {
    console.log('Clearing old data...');
    await pool.query('DELETE FROM rooms');
    await pool.query('DELETE FROM hotels');
    await pool.query('DELETE FROM food_items');
    await pool.query('DELETE FROM drinks');
    // Reset auto-increment counters so IDs start clean again
    await pool.query('ALTER TABLE hotels AUTO_INCREMENT = 1');
    await pool.query('ALTER TABLE food_items AUTO_INCREMENT = 1');
    await pool.query('ALTER TABLE drinks AUTO_INCREMENT = 1');

    console.log('Inserting hotels...');
    for (const h of hotels) {
      await pool.query(
        'INSERT INTO hotels (name, location, rating, reviews, price, image, amenities, description) VALUES (?, ?, ?, ?, ?, ?, ?, ?)',
        h
      );
    }

    console.log('Inserting rooms...');
    await pool.query(
      `INSERT INTO rooms (hotel_id, name, type, guests, price, size, amenities) VALUES
      (1, 'Single Room', 'single', 1, 80.00, '20 sqm', ?),
      (1, 'Double Room', 'double', 2, 120.00, '28 sqm', ?),
      (2, 'Twin Room', 'twin', 2, 115.00, '26 sqm', ?),
      (3, 'Deluxe Room', 'deluxe', 4, 160.00, '40 sqm', ?)`,
      [
        JSON.stringify(['WiFi', 'TV', 'AC']),
        JSON.stringify(['WiFi', 'TV', 'AC', 'Mini Bar']),
        JSON.stringify(['WiFi', 'TV', 'AC']),
        JSON.stringify(['WiFi', 'TV', 'AC', 'Mini Bar', 'Balcony'])
      ]
    );

    console.log('Inserting food items...');
    for (const f of foodItems) {
      await pool.query(
        'INSERT INTO food_items (name, category, price, description, preparation_time) VALUES (?, ?, ?, ?, ?)',
        f
      );
    }

    console.log('Inserting drinks...');
    for (const d of drinks) {
      await pool.query(
        'INSERT INTO drinks (name, category, price, description, size) VALUES (?, ?, ?, ?, ?)',
        d
      );
    }

    console.log('✅ Seed complete!');
  } catch (err) {
    console.error('❌ Seed failed:', err.message);
  } finally {
    await pool.end();
  }
}

seed();
