const validator = require("fastest-validator");
const models = require('../models');
const { default: Validator } = require("fastest-validator");

function save(req, res) {
    const post = {
        title: req.body.title,
        content: req.body.content,
        imageUrl: req.body.image_url,
        categoryId: req.body.category_id,
        userId: req.userData.userId
    }
    const schema = {
        title: { type: "string", optional: false, max: "100" },
        content: { type: "string", optional: false, max: "200" },
        categoryId: { type: "number", optional: false }
    }
    const v = new validator();
    const validationResp = v.validate(post, schema);

    if (validationResp !== true) {
        return res.status(400).json({
            message: "Validation Failed",
            errors: validationResp
        })
    }
    models.categories.findByPk(req.body.category_id).then(results => {
        if (results !== null) {
            models.Posts.create(post).then(result => {
                res.status(201).json({
                    message: "Post created succesfully",
                    post: result
                })
            }).catch(error => {
                res.status(500).json({
                    message: "Something is wrong",
                    error: error
                })
            })
        } else {
            res.status(400).json({
                message: "Category ID not exists",
            })
        }
    })

}
function show(req, res) {
    const id = req.params.id;
    // const user = models.Posts.findByPk(1, {
    //     include:[models.User]
    // })
    models.Posts.findByPk(id, {
        include:[models.User]
    }).then(result => {
        if (result) {
            res.status(200).json(result)
        } else {
            res.status(500).json({
                message: "Something is wrong",
            })
        }
    }).catch(error => {
        res.status(500).json({
            message: "Something is wrong",
            error:error
        })
    })
}
function showAll(req, res) {
    models.Posts.findAll().then(result => {
        res.status(200).json(result)
    }).catch(error => {
        res.status(500).json({
            message: "Something is wrong",
        })
    })
}
function update(req, res) {
    const id = req.params.id;
    const updatePost = {
        title: req.body.title,
        content: req.body.content,
        imageUrl: req.body.image_url,
        categoryId: req.body.category_id,
    }
    const userId = req.userData.userId;

    const schema = {
        title: { type: "string", optional: false, max: "100" },
        content: { type: "string", optional: false, max: "200" },
        categoryId: { type: "number", optional: false }
    }
    const v = new validator();
    const validationResp = v.validate(updatePost, schema);

    if (validationResp !== true) {
        return res.status(400).json({
            message: "Validation Failed",
            errors: validationResp
        })
    }
    models.Posts.update(updatePost, { where: { id: id, userId: userId } }).then(result => {
        res.status(200).json({
            message: "Post updated succesfully",
            post: updatePost
        })
    }).catch(error => {
        res.status(500).json({
            message: "Something is wrong",
            error: error
        })
    })
}
function deletePost(req, res) {
    const id = req.params.id;
    const userId = req.userData.userId;
    models.Posts.destroy({ where: { id: id, userId: userId } }).then(result => {
        res.status(200).json({
            messgae: "Post Deleted successfully",
        })
    }).catch(error => {
        res.status(500).json({
            message: "Something is wrong",
            error: error
        })
    })
}
module.exports = {
    save: save,
    show: show,
    showAll: showAll,
    update: update,
    deletePost: deletePost
}