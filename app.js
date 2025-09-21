const mongoose = require('mongoose');
const url = 'mongodb://localhost/universidad';

mongoose.connect(url,{
    //userNewUrlParser:true,
    useUnifiedTopology:true,
})

.then(()=>console.log('Base de datos conectada'))
.catch((e)=>console.log('Se detecto un error en la coneccion:'+e))

const {Schema}=new mongoose;

const asignaturas = new Schema({
    _id:String,
    materia:String,
    creditos:String
});

const ModeloAsig = mongoose.model('asignaturas',asignaturas);

const listar = async () => {
    const Listasig = await ModeloAsig.find()
    console.log(Listasig)
}

listar();