
const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");

const app = express();
app.use(cors({
    origin: "http://localhost:5173",
    methods: ["GET", "POST", "PUT", "DELETE"],
    allowedHeaders: ["Content-Type"]
}));

app.use(express.json());

mongoose.connect("mongodb://127.0.0.1:27017/fliptrack")
    .then(() => console.log("Connected to MongoDB"))
    .catch((error) => console.log("MongoDB connection error:", error));

app.listen(5001, () => {
    console.log("Server is running on port 5001");
});

// Furniture Schema
const furnitureSchema = mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    purchasePrice: {
        type: Number,
        required: true,
        min: 0
    },
    askingPrice: {
        type: Number,
        required: true,
        min: 0
    },
    status: {
        type: String,
        required: true,
    }
});

const Furniture = mongoose.model("Furniture", furnitureSchema, "furniture");

// Post/Create
app.post("/api/furniture", async (req, res) => {
    const { name, purchasePrice, askingPrice, status } = req.body;

    try {
        await Furniture.create({
            name,
            purchasePrice,
            askingPrice,
            status
        });

        res.status(200).send("Furniture Successfully Added");
    } catch (error) {
        res.status(500).send(error.message);
    }
});

// Get/Read
app.get("/api/furniture", async (req, res) => {
    try {
        const furniture = await Furniture.find();
        res.status(200).send(furniture);
    } catch (error) {
        res.status(500).send(error.message);
    }
});

// Update
app.put("/api/furniture/:id", async (req, res) => {
    const { id } = req.params;
    const { askingPrice, status } = req.body;

    try {
        const furniture = await Furniture.findByIdAndUpdate(
            id,
            { askingPrice, status },
            { new: true, runValidators: true }
        );

        if (!furniture) {
            return res.status(404).send("Furniture listing not found.");
        }

        res.status(200).send("Furniture Updated Successfully.");
    } catch (error) {
        res.status(500).send(error.message);
    }
});

// Delete
app.delete("/api/furniture/:id", async (req, res) => {
    const { id } = req.params;

    try {
        const furniture = await Furniture.findByIdAndDelete(id);

        if (!furniture) {
            return res.status(404).send("Furniture listing not found.");
        }

        res.status(200).send("Furniture Deleted Successfully.");
    } catch (error) {
        res.status(500).send(error.message);
    }
});
