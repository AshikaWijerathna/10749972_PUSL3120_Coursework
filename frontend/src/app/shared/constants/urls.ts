import { environment } from "src/environments/environment";

const SERVER_URL = environment.production? '' : 'http://localhost:3000';

export const FOODS_URL = SERVER_URL + '/api/v1/foods';
export const FOODSKEY_URL = FOODS_URL + '/search/';
export const FOODSTAGS_URL = FOODS_URL+ '/tags';
export const FOODSTAGNAME_URL = FOODS_URL + '/tag/';
export const FOODSID_URL = FOODS_URL + '/';


export const USERLOG_URL = SERVER_URL + '/api/v1/users/loginpage';
export const USER_REGISTER_URL =  SERVER_URL+ '/api/v1/users/registerpage';


export const ORDER = SERVER_URL + '/api/v1/order';
export const CREATENEW_ORDER = ORDER + '/create';
export const NEW_ORDER_URL = ORDER +'/neworder';


export const  PAY_URL = ORDER + '/pay';
export const  ORDER_URL = ORDER + '/track/';
