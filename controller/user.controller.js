const models = require("../models");
const bcryptjs = require("bcryptjs");
const jwt = require("jsonwebtoken");
const validator = require("fastest-validator");

function signUp(req, res) {

    const post = {
        name: req.body.name,
        email: req.body.email,
        password: req.body.password
    }
    const schema = {
        name: { type: "string", optional: false, max: "100" },
        email: { type: "email", optional: false, max: "100"},
        password: { type: "string", optional: false, min: 8, pattern: /(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9])/ },
    }
    const v = new validator();
    const validateResp = v.validate(post, schema);
    if (validateResp !== true) {
        return res.status(400).json({
            message: "Validation Failed",
            errors: validateResp
        })
    }

    models.User.findOne({ where: { email: req.body.email } }).then(result => {
        if (result) {
            res.status(409).json({
                message: "Email is already exists"
            })
        } else {
            bcryptjs.genSalt(10, function (err, salt) {
                bcryptjs.hash(req.body.password, salt, function (err, hash) {
                    const userData = {
                        name: req.body.name,
                        email: req.body.email,
                        password: hash
                    }

                    models.User.create(userData).then(result => {
                        res.status(201).json({
                            message: "User Created Succesfully",
                            result: result
                        })
                    }).catch(error => {
                        res.status(500).json({
                            message: "Something is wrong"
                        })
                    })
                });
            })
        }
    }).catch(error => {
        res.status(500).json({
            message: "Something is wrong"
        })
    })
}
function login(req, res) {
    models.User.findOne({ where: { email: req.body.email } }).then(user => {
        if (user === null) {
            res.status(401).json({
                message: "User not Registered"
            })
        } else {
            bcryptjs.compare(req.body.password, user.password, function (err, result) {
                if (result) {
                    const token = jwt.sign({
                        email: user.email,
                        userId: user.id,
                    }, process.env.JWT_KEY, function (err, token) {
                        res.status(200).json({
                            message: "Login Successfull",
                            token: token
                        })
                    })
                } else {
                    res.status(401).json({
                        message: "User not Registered"
                    })
                }
            })
        }
    }).catch(err => {
        res.status(500).json({
            message: "something is wrong",
            err : err
        })
    })
}
function showUser(req, res) {
    const id = req.params.id;
    models.User.findByPk(id, {include:[models.Posts]}).then(result => {
        res.status(200).json(result)
    })
}

module.exports = {
    signUp: signUp,
    login: login,
    showUser:showUser
}