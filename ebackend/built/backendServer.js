"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
exports.__esModule = true;
var dotenv_1 = __importDefault(require("dotenv"));
dotenv_1["default"].config();
var body_parser_1 = __importDefault(require("body-parser"));
var express_1 = __importDefault(require("express"));
var cors_1 = __importDefault(require("cors"));
var foodRoutes_router_1 = __importDefault(require("./routes/foodRoutes.router"));
var userR_router_1 = __importDefault(require("./routes/userR.router"));
var orderRoutes_router_1 = __importDefault(require("./routes/orderRoutes.router"));
var mongo_config_1 = require("./config/mongo.config");
(0, mongo_config_1.databaseConnection)();
var app = (0, express_1["default"])();
app.use((0, cors_1["default"])());
app.options('*', (0, cors_1["default"])());
app.use(body_parser_1["default"].urlencoded({ extended: true }));
app.use(express_1["default"].json());
app.use((0, cors_1["default"])({
    credentials: true,
    origin: ["http://localhost:4200"]
}));
app.use('/api/v1/foods', foodRoutes_router_1["default"]);
app.use('/api/v1/users', userR_router_1["default"]);
app.use('/api/v1/order', orderRoutes_router_1["default"]);
app.use(express_1["default"].static('public'));
app.get('*', function (req, res) {
    res.sendFile(__dirname + '/public/index.html');
});
var port = process.env.PORT || 3000;
app.listen(port, function () {
    console.log("Web server on port http://localhost:" + port);
});
