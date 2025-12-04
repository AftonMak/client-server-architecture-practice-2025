const { MongoClient } = require("mongodb");

const url = "mongodb://localhost:27017"; // або твій env.MONGO_DATABASE_URL
const dbName = "shopdb";                 // назва твоєї бази

(async () => {
  try {
    const client = new MongoClient(url);
    await client.connect();
    console.log("✓ Connected to MongoDB");

    const db = client.db(dbName);

    // --- створюємо колекцію bills ---
    const bills = db.collection("bills");

    await bills.insertMany([
      {
        customerName: "Koval",
        order: [
          {
            id: "11111111-2222-3333-4444-555555555555",
            amount: 1,
            price: 99,
          }
        ],
        total: 99,
        createdAt: new Date()
      },
      {
        customerName: "Ivanenko",
        order: [
          {
            id: "aaaaaaaa-bbbb-cccc-dddd-eeeeeeeeeeee",
            amount: 3,
            price: 50,
          }
        ],
        total: 150,
        createdAt: new Date()
      }
    ]);

    console.log("✓ Test data inserted into bills");

    await client.close();
    console.log("✓ Connection closed");

  } catch (err) {
    console.error("Error:", err);
  }
})();
