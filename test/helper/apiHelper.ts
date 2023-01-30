import request from "supertest"
import reporter from "../helper/reporter"
/*
let payload = {
    email:"mveifvmrk@gmail.com",
    password:"enteremail",
   
}*/
//get foodid
/*
(async function GET(){
  let res = await request("http://localhost:3000")
        .get("/api/v1/foods")
        //.auth(authToken,{type: 'bearer'})
        .set("Content-Type", "application/json")
        .set("Accept","application/json")
        console.log(`Res: ${JSON.stringify(res.body)}`);
})()
*/

/*
(async function GET(){
    let res = await request("http://localhost:3000")
          .get("/api/v1/foods/search/salad")
          //.auth(authToken,{type: 'bearer'})
          .set("Content-Type", "application/json")
          .set("Accept","application/json")
          console.log(`Res: ${JSON.stringify(res.body)}`);
  })()
*/
/*
  (async function GET(){
    let res = await request("http://localhost:3000")
          .get("/api/v1/foods/tags")
          //.auth(authToken,{type: 'bearer'})
          .set("Content-Type", "application/json")
          .set("Accept","application/json")
          console.log(`Res: ${JSON.stringify(res.body)}`);
  })()
*/
/*
  (async function GET(){
    let res = await request("http://localhost:3000")
          .get("/api/v1/foods/tag/FastFood")
          //.auth(authToken,{type: 'bearer'})
          .set("Content-Type", "application/json")
          .set("Accept","application/json")
          console.log(`Res: ${JSON.stringify(res.body)}`);
  })()
  */
 /*
  (async function GET(){
    let res = await request("http://localhost:3000")
          .get("/api/v1/foods/63c30a6783d49621c8995737")
          //.auth(authToken,{type: 'bearer'})
          .set("Content-Type", "application/json")
          .set("Accept","application/json")
          console.log(`Res: ${JSON.stringify(res.body)}`);
  })()
  */  
/*
(async function POST(testid: string, baseURL:string, endpoint:string,authToken:string,payload:object,){
    if(!baseURL || !endpoint){
        throw Error(`Given ${baseURL}, endpoint ${endpoint} is not valid`)
    }
    baseURL = baseURL.trim()
    endpoint = endpoint.trim()
    reporter.addStep(testid,"info",`Making POST request to ${endpoint}`)
   try {
       let res = await request(baseURL)
        .post(endpoint)
        .auth(authToken,{type: 'bearer'})
        .set("Content-Type", "application/json")
        .set("Accept","application/json")
        .send(payload)
        console.log(`Res: ${JSON.stringify(res)}`);
   } catch (err) {
    err.message = `INvalid POST request`
    throw err
    
       
   }
})("TC001", "http://localhost:3000", "/api/v1/users/loginpage", "", payload)
export default { GET }
*/


