require("dotenv").config();
const mongoose = require("mongoose");
const dns = require("dns");
const Product = require("../models/Product");


dns.setServers(["8.8.8.8", "8.8.4.4"]);

const demoProducts = [
    {
        name: "Data Structures & Algorithms Book",
        description: "Well-maintained DSA reference book, useful for placements and coding interviews.",
        price: 350,
        seller: "Ramu",
        category: "Books",
        image: "/assets/products/dsa-book.jpg",
        stock: 5,
    },
    {
        name: "Python Programming Guide",
        description: "Beginner to intermediate Python book with practice exercises.",
        price: 300,
        seller: "Priya",
        category: "Books",
        image: "/assets/products/python-programming.jpg",
        stock: 5,
    },
    {
        name: "Engineering Mathematics",
        description: "Complete engineering maths textbook, all units covered, minimal markings.",
        price: 320,
        seller: "Kiran",
        category: "Books",
        image: "/assets/products/engineering-maths.jpg",
        stock: 6,
    },
    {
        name: "Wireless Mouse",
        description: "Compact wireless mouse, barely used, works perfectly with laptops.",
        price: 400,
        seller: "Arjun",
        category: "Gadgets",
        image: "/assets/products/wireless-mouse.jpg",
        stock: 8,
    },
    {
        name: "Bluetooth Speaker",
        description: "Portable Bluetooth speaker, good battery backup, great for hostel rooms.",
        price: 800,
        seller: "Divya",
        category: "Gadgets",
        image: "/assets/products/bluetooth-speaker.jpg",
        stock: 4,
    },
    {
        name: "USB-C Hub",
        description: "Multiport USB-C hub with HDMI, USB 3.0 and SD card slots, ideal for laptops.",
        price: 750,
        seller: "Rahul",
        category: "Gadgets",
        image: "/assets/products/usb-c-hub.jpg",
        stock: 5,
    },
    {
        name: "Electric Kettle",
        description: "1L electric kettle, perfect for hostel/PG rooms, auto shut-off feature.",
        price: 450,
        seller: "Lakshmi",
        category: "Hostel Essentials",
        image: "/assets/products/electric-kettle.jpg",
        stock: 10,
    },
    {
        name: "LED Desk Lamp",
        description: "Adjustable LED desk lamp with multiple brightness modes, great for night study.",
        price: 350,
        seller: "Sandeep",
        category: "Hostel Essentials",
        image: "/assets/products/led-desk-lamp.jpg",
        stock: 7,
    },
    {
        name: "Laptop Backpack",
        description: "Spacious, water-resistant laptop backpack, ideal for daily college use.",
        price: 600,
        seller: "Meena",
        category: "Accessories",
        image: "/assets/products/laptop-backpack.jpg",
        stock: 6,
    },
    {
        name: "Smart Watch Band",
        description: "Replacement smart watch band, adjustable strap, fits most standard watches.",
        price: 250,
        seller: "Vikram",
        category: "Accessories",
        image: "/assets/products/smart-watch-band.jpg",
        stock: 9,
    },
];

const seedProducts = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URI);
        console.log("MongoDB connected for seeding...");

        for (const item of demoProducts) {
            await Product.findOneAndUpdate(
                { name: item.name }, 
                { $set: item }, 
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