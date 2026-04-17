const model = require("../models");
const multer = require("multer");
const fs = require("fs");

var storage = multer.diskStorage({
    destination: function (req, file, cb) {
        cb(null, "./uploads");
    },
    filename: function (req, file, cb) {
        cb(null, file.fieldname + "_" + Date.now() + "_" + file.originalname)
    },
})
var upload = multer({
    storage: storage,
}).single("image");


function saveuser(req, res) {
    const user = {
        name: req.body.name,
        email: req.body.email,
        phone: req.body.phone,
        image: req.file.filename,
    }
    model.addUser.create(user).then(results => {
        req.session.message = {
            type: "success",
            message: "User added successfully"
        }
        res.redirect("/")
    }).catch(error => {
        req.session.message = {
            type: "danger",
            message: error
        }
        // res.redirect("/")
    })

}
function addForm(req, res) {
    res.render("adduser", { title: "Add User", users: null })
}
function showUser(req, res) {
    model.addUser.findAll({}).then(results => {
        res.render("index", { title: 'Home Page', users: results })
    }).catch(error => {
        req.session.message = {
            type: "danger",
            message: error
        }
    })
}
function updateUser(req, res) {
    const user = {
        name: req.body.name,
        email: req.body.email,
        phone: req.body.phone,
    }
    if (req.file) {
        user.image = req.file.filename;
        try {
            fs.unlinkSync('./uploads/'+req.body.old_image)
        } catch(err) {
            console.log(err);
        }
    } else {
        user.image = req.body.old_image;
    }
    model.addUser.update(user, { where: { id: req.params.id } }).then(results => {
        req.session.message = {
            type: "success",
            message: "User updated successfully"
        }
        res.redirect("/");
    }).catch(error => {
        req.session.message = {
            type: "danger",
            message: error
        }
    })
}
function showUserId(req, res) {
    model.addUser.findByPk(req.params.id).then(results => {
        // res.render("index", { title: 'Home Page', users: results })
        res.render("adduser", { title: "Edit User", users: results })
    }).catch(error => {
        req.session.message = {
            type: "danger",
            message: error
        }
    })
}
function deleteUser(req, res) {
    id = req.params.id;
    model.addUser.findByPk(id).then(user => {
        if (!user) {
            return res.redirect("/");
        }
        return model.addUser.destroy({where: {id:id}}).then(results => {
            if(user.image) {
                try {
                    fs.unlinkSync('./uploads/'+user.image);
                } catch(err) {
                    console.log(err);
                }
            }
            req.session.message = {
                type: "success",
                message: "User deleted successfully"
            }
            res.redirect("/");
        })
    }).catch(error => {
        req.session.message = {
            type: "danger",
            message: "Some error occured"
        }
        res.redirect("/");
    })
}
module.exports = {
    saveuser: saveuser,
    upload: upload,
    addForm: addForm,
    showUser: showUser,
    updateUser: updateUser,
    showUserId: showUserId,
    deleteUser: deleteUser
}