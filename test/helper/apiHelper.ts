import request from "supertest"
import reporter from "../helper/reporter"

let payload = {
    name:"vefkjpobo",
    email:"bneo@gmail.com",
    password:"linkewvrk",
    address: "v;nerwok"

}
//get foodid
async function GET(testid: string, baseURL:string, endpoint:string,authToken:string,queryParams:object,){
    if(!baseURL || !endpoint){
        throw Error(`Given ${baseURL}, endpoint ${endpoint} is not valid`)
    }
    baseURL = baseURL.trim()
    endpoint = endpoint.trim()
    reporter.addStep(testid,"info",`Making GET request to ${endpoint}`)
   try {
       return await request(baseURL)
        .get(endpoint)
        .query(queryParams)
        .auth(authToken,{type: 'bearer'})
        .set("Content-Type", "application/json")
        .set("Accept","application/json")
   } catch (err) {
    err.message = `INvalid GET request`
    throw err
       
   }
}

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
})("TC001", "https://awfoodholdings.onrender.com", "/users/registerpage", "", payload)
export default { GET }



