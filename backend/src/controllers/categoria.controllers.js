import getConnecion from "./../db/database.js"
const getCategorias = async (req, res)=>{
    try {
        const connection = await getConnecion();
const result = await connection.query("SELECT CategoriaID, CategoriaNombre, Descripcion, Imagen FROM categorias")
res.json(result);

    } catch (error) {
        console.error("Error 500")
    }

}
export const methodHTTP ={
    getCategorias
}   