import express from "express"
import bruxos from "./src/data/bruxos.js"

const app = express();
app.use(express.json());

const severPort =3000;

//rota raiz para ver esta tudo ok com o sever
app.get("", (req,res) => {
    res.send("servidor funcionando...");

})


//criar a rota get bruxos
app.get("/bruxos",(req,res) => {
    res.json(bruxos);
})

//criar a rota do get by id
app.get ("/bruxos/:id", (req,res) => {
    //capturar o id pela url/link da solicitação
    const id = parseInt(req.params.id);

    const bruxo = bruxos.find(b => b.id === id);

    if(bruxo) {
     res.status(200).json(bruxo)  
    } else {
        res.status(404),json({
            mensagem:"bruxo(a) nao encontrado!"
        })
    }
    
})

//iniciar o servidor
app.listen(severPort, () => {
    console.log("servidor esta rodando...");
});