import express, {Request, Response} from "express";


const app = express()
const PORT = 4000;

app.use(express.json())

const products = [
    {id: 1, name: "ProductA", price: 10.00, category: "Electronics"},
    {id: 2, name: "ProductB", price: 20.00, category: "fruit"},
    {id: 3, name: "ProductC", price: 30.00, category: "accessories"},
]

// .query for ?cate...
// .params for /:id 

app.get("/products", (req: Request, res: Response)=>{
    const category = req.query.category || undefined
    console.log(category);
    
    

    if(category){
        const filteredByCategory = products.filter((product)=> product.category === category.toLowerCase())

        return res.json({
            message: "Category type shii",
            products: filteredByCategory
        })
    }

    return res.json({success:true, message: "Products displayed type shii", products})

})

app.get("/products/:id", (req: Request, res: Response)=>{
    const productId = req.params.id
    console.log("Product ID:", productId)

    products.find(product =>{
        return product.id == Number(productId) && res.json({success:true, message: `Products ${productId} displayed type shii`, product})
    })
})

app.post("/products", (req: Request, res: Response)=>{
    console.log(req.body)

    const newProd = {...req.body}

    console.log(newProd)
})



app.listen(PORT, ()=>{
    console.log(`Server is running on localhost: ${PORT}`)
})