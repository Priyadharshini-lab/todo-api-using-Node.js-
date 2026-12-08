import express from'express';
const app=express.Router();
let nextId=1;
const todos=[];
app.get('/',(req,res)=>res.json(todos));
app.get('/:id',(req,res)=>{
    const todo=todos.find((t)=>t.id===Number(req.params.id));
    if(!todo) return res.status(404).json({error:'Todo not found'})
    res.json(todo);
})
app.post('/',(req,res)=>{
    const title=req.body?.title;
    if(!title) return res.status(400).json({error:"Title is requires"})
    const todo={id:nextId++,title,done:false};
    todos.push(todo)
    res.status(201).json(todo)
    })
app.patch('/:id',(req,res)=>{
    const todo = todos.find((t)=>t.id===Number(req.params.id))
    if(!todo){
        return res.status(404).json({error:'Todo not found'})
    }
    if(Object.keys(req.body).length===0){
        return res.status(400).json({
            error:"Nothing to update"
        })
    
    }
    if(req.body.title!==undefined){
            todo.title=req.body.title;
        }
    if(req.body.done!==undefined){
            todo.done=req.body.done;
        }
    res.status(200).json(todo);
    

})
app.delete('/:id', (req, res) => {

    const index = todos.findIndex(
        (t) => t.id === Number(req.params.id)
    );

    if (index === -1) {
        return res.status(404).json({
            error: 'Todo not found'
        });
    }

    todos.splice(index, 1);

    res.status(204).end();
});
export default app;