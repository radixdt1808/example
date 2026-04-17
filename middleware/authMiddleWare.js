// const express = require('express');
const jwt = require('jsonwebtoken');

function checkAuth(req, res, next) {
    try {
        const token = req.headers.authorization.split(" ")[1];
        const decodetoken = jwt.verify(token, process.env.JWT_KEY);
        req.userData = decodetoken;
        next();
    } catch(err) {
        return res.status(401).json({
            "message": "Invalid token",
            "error":err
        })
    }
}

module.exports = {
    checkAuth: checkAuth
}