
// Unsupported endpoints

const notFound = (req, res, next) => {
    const err = new Error(`not found - ${req.originalUrl}`)
    res.status(404)
    next()
}

// Error middleware
const errorHandler = (error, req, res, next) => {
    if (res.headerSent) {
        return next(error)
    }
    res.status(error.code || 500).json({message: error.message || "An unknow error occured"})
}

module.exports = { notFound, errorHandler };