"use strict";
exports.__esModule = true;
exports.databaseConnection = void 0;
var mongoose_1 = require("mongoose");
var databaseConnection = function () {
    (0, mongoose_1.connect)(process.env.MONGODB_URL, {
        useNewUrlParser: true,
        useUnifiedTopology: true
    }).then(function () { return console.log("Mongo DB connection is successful"); }, function (error) { return console.log('Mongo DB conection is unsuccessful'); });
};
exports.databaseConnection = databaseConnection;
