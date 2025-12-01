import express from 'express'
import cors from 'cors'
const app = express()

app.use(cors())

app.get('/', (req, res) => {
  res.send('Hello World')
})
app.get('/user/:id',(req,res)=>{
    // const q = req.params
    // console.log(q.id)
    const q = req.query
    console.log(q)
    console.log(q.name)

    res.json({'userid' : q.name})
})

app.get('/sound/:name',(req,res)=>{
    const {name} = req.params
    if(name == "dog"){
        res.json({'userid' : 'ㅎㅇ'})
    }else if(name == "cat"){
        res.json({'userid' : 'cat'})
    }else if(name == "pig"){
        res.json({'userid' : 'pig'})
    }else{
        res.json({'userid' : '알수없음'})
    }
    
    
})

app.listen(3000)
