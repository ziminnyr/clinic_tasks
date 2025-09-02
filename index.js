require("dotenv").config();

const express = require("express");
const chalk = require("chalk");
const path = require("path");
const mongoose = require("mongoose");
const cookieParser = require("cookie-parser");
const { addTask, editTask, getTasks, removeTask } = require("./tasks.controller");
const { addUser, loginUser } = require("./users.controller");
const auth = require("./middlewares/auth.js");

const PORT = 3003;

const app = express();

app.set("view engine", "ejs");
app.set("views", "pages");

app.use(express.json());
app.use(cookieParser());
app.use(express.static(path.resolve(__dirname, "public")));
app.use(
  express.urlencoded({
    extended: true,
  })
);

app.get("/login", async (req, res) => {
  res.render("login", {
    title: "Запись к врачу",
    error: undefined,
  });
});

app.post("/login", async (req, res) => {
  try {
    const token = await loginUser(req.body.email, req.body.password);
    res.cookie("token", token, { httpOnly: true });
    res.user = req.body.email;
    res.redirect("/tasks");
  } catch (e) {
    res.render("login", {
      title: "Запись к врачу",
      error: e.message,
    });
  }
});

app.get("/register", async (req, res) => {
  res.render("register", {
    title: "Запись к врачу",
    error: undefined,
  });
});

app.post("/register", async (req, res) => {
  try {
    await addUser(req.body.email, req.body.password);
    res.redirect("./login");
  } catch (e) {
    if (e.code === 11000) {
      res.render("register", {
        title: "Запись к врачу",
        error: "Email is already registered",
      });
      return;
    }
    res.render("register", {
      title: "Запись к врачу",
      error: e.message,
    });
  }
});

app.get("/logout", (req, res) => {
  res.cookie("token", "", { httpOnly: true });

  res.redirect("/");
});

app.get("/", async (req, res) => {
  const token = req.cookies.token;

  res.render("index", {
    title: "Запись к врачу",
    token: token ? token : null,
    created: false,
    error: undefined,
  });
});

app.post("/", async (req, res) => {
  try {
    await addTask(req.body.name, req.body.phone, req.body.problem);
    res.render("index", {
      title: "Запись к врачу",
      tasks: await getTasks(),
      userEmail: req.user ? req.user.email : null,
      created: true,
      error: false,
      token: req.cookies.token || null,
    });
  } catch (e) {
    console.error("Creation error", e);
    res.render("index", {
      title: "Запись к врачу",
      tasks: await getTasks(),
      userEmail: req.user ? req.user.email : null,
      created: false,
      error: true,
      token: req.cookies.token || null,
    });
  }
});

// app.put("/:id", async (req, res) => {
//   try {
//     await editTask({ id: req.params.id, title: req.body.title });
//     res.render("index", {
//       title: "Запись к врачу",
//       tasks: await getTasks(),
//       userEmail: req.user.email,
//       created: false,
//       error: e.message,
//     });
//   } catch (e) {
//     res.render("index", {
//       title: "Запись к врачу",
//       tasks: await getTasks(),
//       userEmail: req.user.email,
//       created: false,
//       error: e.message,
//     });
//   }
// });

// app.delete("/:id", async (req, res) => {
//   try {
//     await removeTask(req.params.id);
//     res.render("index", {
//       title: "Запись к врачу",
//       tasks: await getTasks(),
//       userEmail: req.user.email,
//       created: false,
//       error: false,
//     });
//   } catch (e) {
//     res.render("index", {
//       title: "Запись к врачу",
//       task: await getTasks(),
//       userEmail: req.user.email,
//       created: false,
//       error: e.message,
//     });
//   }
// });

app.use(auth);

app.get("/tasks", async (req, res) => {
  res.render("tasks", {
    title: "Заявки с формы",
    tasks: await getTasks(),
    userEmail: req.user ? req.user.email : null,
    created: false,
    error: undefined,
  });
});

mongoose.connect(process.env.MONGO_CONNECTION_STRING).then(() => {
  app.listen(PORT, () => {
    console.log(chalk.green(`Server has been started on port ${PORT}...`));
  });
});
