require("dotenv").config();
const express = require("express");
const path = require("path");
const readDB = require("./utils/readFile");
const { read, write } = require("fs");
const writeDb = require("./utils/writeFile");

const app = express();
app.use(express.json())

//Barcha userslarni olish
  app.get("/users", async (req, res) => {

    let users = await readDB("users.json");

    return res.json(users)

  });

//Userslarni alohida olish
  app.get("/users/:id", async (req, res) => {
    let {id} = req.params;

    let users = await readDB("users");

    let findUsers = users.find((user) =>user.id == id);

    if(!findUsers) return res.status(404).json({massage: 'User not found', status: 404})

      return res.json(findUsers)
    
  })

  //Userslarni yaratish
  app.post("/users/create", async (req, res) => {
    let newUsers = req.body;
    let users = await readDB("users");

    newUser = {
  id: users.length ? users.at(-1).id + 1 : 1,
  ...newUsers,
  createdAt: new Date().toLocaleTimeString(),
};


    users.push(newUsers);

    await writeDb("users", users);

    return res.status(201).json({massage: `User successfully created !`, status: 201})
  })

let PORT = process.env.PORT || 3000;

app.listen(PORT, () =>
  console.log(`Server is running on ${PORT}-port`)
);
