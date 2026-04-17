function upload(req, res) {
    if(req.file.filename) {
        res.status(201).json({
            message: 'file uploaded',
            url: req.file.filename
        })
    } else {
        res.status(500).json({
            message: 'something is wrong'
        })
    }
}
module.exports = {
    upload:upload
}