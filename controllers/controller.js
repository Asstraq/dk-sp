const UserController =(req, res) =>{
    try{
        res.status(200).send('<h1>Test user data</h1>')
       
    } catch (error){
        console.log('error in API',error)
    }
    
}

module.exports = {UserController}