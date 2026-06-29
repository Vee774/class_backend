const express = require("express")
const app = express()
const data=require('./data/userdata')
require('dotenv').config();
const port = process.env.PORT 
const bodyParser = require("body-parser");

 

app.use(express.json()); 
app.get('/getallproduct', (req, res)=>{
    res.send(data)
    console.log('data successfully fected')
})
app.get('/getsingledata/:id', (req, res) => {
    let id = req.params.id
    // const { id } = req.params
    id = Number(id)
    
    const checkdata = data.find((ele) => ele.id === id)

    if (!checkdata) {
        res.status(400).json({
            status: false,
            message:'user not found'
        })
        return
    }
    res.status(200).json({
        status: true,
        data:checkdata
    })
    console.log('found data',checkdata)
    
})


app.post('/add_data', (req, res) => {
    const { name, email } = req.body
    if (!name && !email) {
        res.status(404).json({
            status: false,
            message:'please fill all field correctly'
        })
        return
    }
    const newData = {
        id: data.length + 1,
        name: name.trim(),
        email:email.trim()
    }
   data.push(newData)
    res.status(200).json({
        status: true,
        message:'user successfully added'
    })
})
app.patch('/edit_data/:id', (req, res) => {
    const { name, email } = req.body
    let { id } = req.params
    id = Number(id)
    
    const findUser = data.find((ele) => ele.id === id)
    if (!findUser) {
        res.status(400).json({
            status: true,
            message:"user does not exist "
        })
        return
    }
    if (name) findUser.name = name
    if (email) findUser.email = email
    
    res.status(200).json({
        status: true,
        message:'user succesfully updated'
    })
})
 
app.put("/edit_data/:id", (req, res) => {
    const { name, email } = req.body
    let { id } = req.params
    id = Number(id)
    
    const findUser = data.find((ele) => ele.id === id)
    if (!findUser) {
        res.status(400).json({
            status: false,
            message:'user not found'
        })
        return
    }
    if (!name && !email) {
        res.status(400).json({
            status: false,
            message:'all field are required to be updated'
        })
        return
    }
    findUser.name = name
    findUser.email = email
    
    res.status(200).json({
        status: true,
        message: 'user successfully updated'
    })
});
app.delete('/delete/:id', (req, res) => {
    let { id } = req.params
    id=Number(id)
    const userToBeDelected = data.findIndex((ele) => ele.id === id)
    if (userToBeDelected=== -1) {
        res.status(404).json({
            status: false,
            message:'user not found'
        })
        return
    }
    data.splice(userToBeDelected, 1)
    res.status(200).json({
        status: true,
        message:'user successfully deleted'
    })
})
app.listen( port,() => {
    console.log(`server is  running on ${port}`)
})
// console.log(data)
// GET
// POST SIGN UP/CREATE
//PUT   UPDATE FULLY
//PATCH
// DELETE

// req.body
// req.params
// req.query


// res.send
// res.status
// res.json