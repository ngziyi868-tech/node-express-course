const dns = require("node:dns");
dns.setServers(["8.8.8.8", "8.8.4.4"]);
const servers = dns.getServers();
console.log("Node.js is using these DNS servers:", servers);



require("dotenv").config();

const { connect } = require("mongoose");
const connectDB = require("./db/connect");
const Product = require("./models/product");

const jsonProducts = require("./products.json");

const start = async () => {
  try {
    await connectDB(process.env.MONGO_URI);
    await Product.deleteMany();
    await Product.create(jsonProducts)
    console.log('Sucesss!!!')
    process.exit(0)
  } catch (error) {
    console.log(error);
    process.exit(1)
  }
};

start()