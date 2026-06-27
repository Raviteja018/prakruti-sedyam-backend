const prisma = require("../prisma/client");

const getCategories = async (req, res) => {
    try {
        const categories = await prisma.category.findMany({
            include:{
                subCategories: true,
            },
            orderBy:{
                name:'asc',
            }
        });
        res.status(200).json(categories)
    } catch (err) {
        res.status(500).json({message:"Something went wrong"})
    }
}

module.exports = {getCategories}

