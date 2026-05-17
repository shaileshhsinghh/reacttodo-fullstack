const errorhandler = (err,req,res,next)=>{
    console.error(err.stack);

    res.status(500).json({
        success:"false",
        message: err.message || 'Internal Server Error'
    });
};

const notfound = (req,res,next)=>{
    res.status(501).json({
        success:'false',
        message:"Route not implemented"
    });
};

module.exports = { errorhandler , notfound };

