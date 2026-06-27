require("dotenv").config();
const { PrismaClient } = require("@prisma/client");
const { PrismaMariaDb } = require("@prisma/adapter-mariadb");

const adapter = new PrismaMariaDb(process.env.DATABASE_URL);
const prisma = new PrismaClient({ adapter });

const categories = require("./data/categories");
const subCategories = require("./data/subCategories");
const products = require("./data/products");

async function main() {
  await prisma.orderItem.deleteMany();
  await prisma.order.deleteMany();
  await prisma.cartItem.deleteMany();
  await prisma.cart.deleteMany();
  await prisma.product.deleteMany();
  await prisma.subCategory.deleteMany();
  await prisma.category.deleteMany();

  for (const category of categories) {
    const createdCategory = await prisma.category.create({
      data: category,
    });

    const subs = subCategories[category.name] || [];

    for (const sub of subs) {
      const createdSub = await prisma.subCategory.create({
        data: {
          name: sub,
          slug: sub.toLowerCase().replace(/ /g, "-"),
          categoryId: createdCategory.id,
        },
      });

      const items = products[sub] || [];

      for (const product of items) {
        await prisma.product.create({
          data: {
            name: product.name,
            slug: product.name.toLowerCase().replace(/ /g, "-"),

            shortDescription: product.name,

            description:
              "Premium quality product prepared for demo purposes.",

            price: product.price,

            mrp: product.mrp,

            stock: 100,

            sku: `SKU-${Math.floor(Math.random() * 1000000)}`,

            image: product.image || "/products/default.png",

            rating: 4.5,

            reviews: Math.floor(Math.random() * 150),

            isTopSeller: product.topSeller || false,

            isFeatured: false,

            subCategoryId: createdSub.id,
          },
        });
      }
    }
  }

  console.log("Seed Completed");
}

main()
  .catch(console.error)
  .finally(async () => {
    await prisma.$disconnect();
  });