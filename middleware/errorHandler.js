const errorHandler = (err, req, res, next) => {

    console.error(err);

    res.status(err.status || 500).render("errors/500");

};

module.exports = errorHandler;