
import express from "express"
import mongoose from "mongoose";
import cors from "cors"
import dotenv from "dotenv"

dotenv.config()

const app = express()
const port = 3002

app.use(express.json())
app.use(cors())


mongoose.connect(process.env.DB_URL)
.then(() => console.log("DB is connected"))
.catch(err => console.log(err))


const productSchema = mongoose.Schema({
    name: String,
    price: Number
})
const productModel = mongoose.model("product", productSchema)


app.post('/add', async (req, res) => {
    const {name, price} = req.body
    await productModel.insertMany({name, price})
    res.json({message: "success"})
})

app.get("/product", async (req, res) => {
    const products = await productModel.find()
    res.json({message: "success", data: products})
})


app.get("/product/:id", async (req, res) => {
    const id = req.params.id
    const product = await productModel.findById(id)
    res.json({message: "success", data: product})
})


app.delete('/product', async (req, res) => {
    const {id} = req.body
    try {
        const product = await productModel.findByIdAndDelete(id)
        res.json({message: "success", data: product})
    } catch(err) {
        res.json({message: "error", error: err})
    }
})


app.listen(port, () => console.log(`Example app listening on port ${port}!`))
