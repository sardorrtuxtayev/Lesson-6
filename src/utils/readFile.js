const fs = require("node:fs/promises");
const path = require("node:path");

const readDb = async (filename) => {
  let data = await fs.readFile(
    path.join(process.cwd(), "db", filename + ".json"),
    "utf-8"
  );
  return JSON.parse(data);
};

module.exports = readDb;
