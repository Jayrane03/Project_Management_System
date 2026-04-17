const express = require("express")
const cors = require("cors")

const app = express()

app.use(cors())
app.use(express.json())

app.use(require("./routes/project-routes"))
app.use(require("./routes/task-routes"))
app.use(require("./routes/auth-routes"))
module.exports = app