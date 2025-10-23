const mongoose = require('mongoose');
require('dotenv').config();
const Car = require('./models/Car');

const seedCars = [
  // --- Sports Cars ---
  { name: 'Porsche 911 Turbo', type: 'Sports', price: '₹12,450/day', availability: 'Yes', features: '500 HP, 0-60 in 2.9s', img: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=2070&auto=format&fit=crop' },
  { name: 'Lamborghini Aventador', type: 'Sports', price: '₹24,900/day', availability: 'Yes', features: '770 HP, AWD', img: 'https://images.unsplash.com/photo-1603796662110-7a87df8d4c2f?q=80&w=2070&auto=format&fit=crop' },
  { name: 'Ferrari 488 GTB', type: 'Sports', price: '₹20,750/day', availability: 'No', features: '660 HP, 3.0s 0-60', img: 'https://images.unsplash.com/photo-1592194996308-7b43878e84a6?q=80&w=2070&auto=format&fit=crop' },
  { name: 'McLaren 720S', type: 'Sports', price: '₹22,300/day', availability: 'Yes', features: '710 HP, 2.8s 0-60', img: 'https://images.unsplash.com/photo-1610647752706-5ab9886e4156?q=80&w=2070&auto=format&fit=crop' },
  { name: 'Chevrolet Corvette Z06', type: 'Sports', price: '₹16,600/day', availability: 'Yes', features: '670 HP, 2.6s 0-60', img: 'https://images.unsplash.com/photo-1614093986859-47f424cc14db?q=80&w=2070&auto=format&fit=crop' },

  // --- SUV ---
  { name: 'Toyota Land Cruiser', type: 'SUV', price: '₹9,960/day', availability: 'Yes', features: '4WD, 8 seats', img: 'https://images.unsplash.com/photo-1605559424843-9e4c228bf1c2?q=80&w=2064&auto=format&fit=crop' },
  { name: 'Jeep Wrangler', type: 'SUV', price: '₹9,130/day', availability: 'Yes', features: 'Off-road capable', img: 'https://images.unsplash.com/photo-1603796728797-9e5b108d9f8a?q=80&w=2064&auto=format&fit=crop' },
  { name: 'Range Rover Sport', type: 'SUV', price: '₹12,450/day', availability: 'No', features: 'Luxury, 400 HP', img: 'https://images.unsplash.com/photo-1594059506418-65d5f1f7a3ab?q=80&w=2064&auto=format&fit=crop' },
  { name: 'Ford Bronco', type: 'SUV', price: '₹8,300/day', availability: 'Yes', features: 'Off-road, 310 HP', img: 'https://images.unsplash.com/photo-1624946971359-1d1c5f6e3f1d?q=80&w=2064&auto=format&fit=crop' },

  // --- Sedan ---
  { name: 'Honda Accord', type: 'Sedan', price: '₹6,640/day', availability: 'No', features: 'Hybrid, 40 MPG', img: 'https://images.unsplash.com/photo-1502877338535-766e1452684a?q=80&w=2072&auto=format&fit=crop' },
  { name: 'BMW 5 Series', type: 'Sedan', price: '₹7,470/day', availability: 'Yes', features: 'Luxury interior', img: 'https://images.unsplash.com/photo-1593352216400-5a6f374e27be?q=80&w=2072&auto=format&fit=crop' },
  { name: 'Mercedes-Benz E-Class', type: 'Sedan', price: '₹8,300/day', availability: 'Yes', features: 'Premium comfort', img: 'https://images.unsplash.com/photo-1598546720078-8659873bc42d?q=80&w=2072&auto=format&fit=crop' },
  { name: 'Audi A6', type: 'Sedan', price: '₹7,885/day', availability: 'Yes', features: 'Tech-focused', img: 'https://images.unsplash.com/photo-1592800809928-5b814f7ac5d6?q=80&w=2072&auto=format&fit=crop' },
  { name: 'Toyota Camry', type: 'Sedan', price: '₹6,225/day', availability: 'Yes', features: 'Reliable, 38 MPG', img: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=2072&auto=format&fit=crop' }
];

mongoose.connect(process.env.MONGO_URI)
  .then(async () => {
    console.log('MongoDB connected');
    await Car.deleteMany({});
    await Car.insertMany(seedCars);
    console.log('Car data seeded successfully');
    mongoose.connection.close();
  })
  .catch(err => console.error('MongoDB connection error:', err));
