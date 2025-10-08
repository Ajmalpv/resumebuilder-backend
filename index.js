//import json server library
const jsonServer=require('json-server')

//create a express like server instance
const rBuilderServer=jsonServer.create()

//tell json server to use db.json as its server source
const router=jsonServer.router('db.json')

const middleware=jsonServer.defaults()

rBuilderServer.use(router)
rBuilderServer.use(middleware)

const PORT=process.env.PORT || 3000

rBuilderServer.listen(PORT,()=>{
    console.log(`rb server running at port ${PORT} and waiting for client request`)
})

