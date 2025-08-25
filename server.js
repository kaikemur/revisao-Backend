import express from "express"
import dados from "./src/data/dados.js"

const {bruxos,casas,varinhas,animal,pocoes} = dados;

const app = express();
app.use(express.json());

const severPort =3000;

//rota raiz para ver esta tudo ok com o sever
app.get("/", (req,res) => {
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
//criar a rota get by name
app.get("/bruxos/nome/:nome", (req,res) =>{
    let nome = req.params.nome;
    nome = nome.toLowerCase();

    const nomesFiltrados = bruxos.filter(b => b.nome.toLowerCase().includes(nome))

    if(nomesFiltrados){
        res.status(200).json(nomesFiltrados);
    }else{
        res.status(404).json({
            mensagem: "bruxo não encontrado!"
        })
    }
})


app.get("/bruxos", (req,res) => {
    if (bruxos.length > 0) {
        res.status(200).json(bruxos);
    }else{
    res.status(404).json({
        mensagem:"nenhum BRUXO encontrado"
    })
}
})

app.get("/casas", (req,res) => {
    if (casas.length > 0) {
        res.status(200).json(casas);
    }else{
    res.status(404).json({
        mensagem:"nenhuma casa encontrada"
    })
}
})

app.get("/varinhas", (req,res) => {
    if (varinhas.length > 0) {
        res.status(200).json(varinhas);
    }else{
    res.status(404).json({
        mensagem:"nenhuma varinha encontrada"
    })
}
})

app.get("/animal", (req,res) => {
    if (animal.length > 0) {
        res.status(200).json(animal);
    }else{
    res.status(404).json({
        mensagem:"nenhum animal encontrado"
    })
}
})

app.get("/pocoes", (req,res) => {
    if (pocoes.length > 0) {
        res.status(200).json(pocoes);
    } else {
    res.status(404).json({
        mensagem:"nenhuma poção foi encontrada!"
    })
}
})

//iniciar o servidor
app.listen(severPort, () => {
    console.log("servidor esta rodando...");
});