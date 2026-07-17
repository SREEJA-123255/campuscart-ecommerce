// backend/seed/seedProducts.js
//
// Idi run cheste, 6 demo products database lo add avutayi (already unna
// products delete avvavu). Same script malli run chesina, duplicate create
// avvakunda "name" match చేసి update chestundi (upsert).
//
// Run cheyadam ela (backend folder lo undi):
//   node seed/seedProducts.js

require("dotenv").config();
const mongoose = require("mongoose");
const dns = require("dns");
const Product = require("../models/Product");

// Some WiFi/hostel networks block default DNS SRV lookups for mongodb+srv://
// Using Google's DNS fixes this (same fix already used in config/db.js)
dns.setServers(["8.8.8.8", "8.8.4.4"]);

const demoProducts = [
    {
        name: "Data Structures & Algorithms Book",
        description: "Well-maintained DSA reference book, useful for placements and coding interviews.",
        price: 350,
        category: "Books",
        image: "/assets/products/dsa-book.jpg",
        stock: 5,
    },
    {
        name: "Python Programming Guide",
        description: "Beginner to intermediate Python book with practice exercises.",
        price: 300,
        category: "Books",
        image: "/assets/products/python-programming.jpg",
        stock: 5,
    },
    {
        name: "Wireless Mouse",
        description: "Compact wireless mouse, barely used, works perfectly with laptops.",
        price: 400,
        category: "Gadgets",
        image: "/assets/products/wireless-mouse.jpg",
        stock: 8,
    },
    {
        name: "Bluetooth Speaker",
        description: "Portable Bluetooth speaker, good battery backup, great for hostel rooms.",
        price: 800,
        category: "Gadgets",
        image: "/assets/products/bluetooth-speaker.jpg",
        stock: 4,
    },
    {
        name: "Laptop Backpack",
        description: "Spacious, water-resistant laptop backpack, ideal for daily college use.",
        price: 600,
        category: "Accessories",
        image: "/assets/products/laptop-backpack.jpg",
        stock: 6,
    },
    {
        name: "Electric Kettle",
        description: "1L electric kettle, perfect for hostel/PG rooms, auto shut-off feature.",
        price: 450,
        category: "Hostel Essentials",
        image: "/assets/products/electric-kettle.jpg",
        stock: 10,
    },
];

const seedProducts = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URI);
        console.log("MongoDB connected for seeding...");

        for (const item of demoProducts) {
            await Product.findOneAndUpdate(
                { name: item.name }, // match by name
                { $set: item }, // insert or update
                { upsert: true, new: true }
            );
            console.log(`Seeded: ${item.name}`);
        }

        console.log("All demo products seeded successfully!");
        process.exit(0);
    } catch (error) {
        console.error("Seeding failed:", error.message);
        process.exit(1);
    }
};

seedProducts();