const express = require("express");
const app = express();
const PORT = process.env.PORT || 3000;
const path = require("path");
const hbs = require("hbs");
require("./conn");
app.set("view engine", "hbs");
app.use(express.urlencoded({ extended: false }));
app.use(express.json());
const EmployeeSchema = require("./Models/register");

//
const static_path = path.join(__dirname, "./public");
app.use(express.static(static_path));

// template path
const template_path = path.join(__dirname, "./templates/views");

// set the views
app.set("views", template_path);

// partials path
const partials_path = path.join(__dirname, "./templates/partials");

// register partials
hbs.registerPartials(partials_path);

// routing


app.get("/", (req, res) => {
  res.render("index");
});
app.get("/login", (req, res) => {
  res.render("login");
});
app.get("/register", (req, res) => {
  res.render("register");
});
app.get("/article", (req, res) => {
  res.render("article");});
//create a new user in our database
app.post("/register", async (req, res) => {
  try {
     const existingUser = await EmployeeSchema.findOne({ Email: req.body.Email });

    if (existingUser) {
      return res.status(400).send("Email already registered, please login.");
    }
    if (req.body.password === req.body.confirm_password) {
  const PersonData = new EmployeeSchema(req.body);
  const saveData = await PersonData.save();
  console.log("data saved");
  res.status(200).render("login");
} else {
  res.send("Passwords do not match");
}
  } catch (err) {
    console.log(err);
    res.status(500).json({ error: "internal server error" });
  }
});


app.post("/login", async (req, res) => {
  try {
      const 
      { Email, password } = req.body;
      const user = await EmployeeSchema.findOne({ Email: Email });

      if (user && user.password === password) {
        res.status(200).render("article");
      } else {
        res.send("invalid login details");
      }
  }
  catch (err) {
    console.log(err);
    res.status(500).json({ error: "internal server error" });
  } 
});
app.listen(PORT, () => {
  console.log(`Listening on port ${PORT}`);
});
