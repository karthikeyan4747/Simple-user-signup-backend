const mysql = require("mysql2/promise");

const pool = mysql.createPool({
    host:'localhost',
    user:'root',
    password:'030504',
    database:'auth_system'
})


module.exports = pool