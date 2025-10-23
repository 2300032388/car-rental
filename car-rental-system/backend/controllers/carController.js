import Car from '../models/Car.js';

export const getCars = async (req, res) => {
  const cars = await Car.find();
  res.json(cars);
};

export const addCar = async (req, res) => {
  const newCar = new Car(req.body);
  await newCar.save();
  res.status(201).json({ message: 'Car added' });
};
