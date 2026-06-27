const prisma = require('../prisma/client');

const getProducts = async(req, res) => {
    try {
        const {category, subcategory} = req.query;

        const where = {};

        if(subcategory){
            where.subCategory = {
                slug:subcategory,
            };
        }

        if(category){
            where.subcategory = {
                category:{
                    slug:category
                }
            }
        }

        const products = await prisma.product.findMany({
            where,
            include:{
                subCategory:{
                    include:{
                        category:true,
                    }
                }
            }
        })

        res.json(products)
    } catch (err) {
        res.status(500).json({message:err.message})
    }
}


const getProduct = async(req, res) => {
    const product = await prisma.product.findUnique({
        where:{
            id:Number(req.params.id),
        },
        include:{
            subCategory:{
                include:{
                    category:true,
                }
            }
        }
    })
    if(!product){
        return res.status(404).json({
            message:"Product not  found",
        })
    }
    res.json(product);
}

module.exports = { getProducts }