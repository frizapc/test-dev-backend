import BadRequestException from "../exceptions/badRequest.exception.js";

const errorHandler = (
  err,
  req,
  res,
  next
) => {
  console.error('Error:', err);

  if (err instanceof BadRequestException) {
    return res.status(400).json({
      success: false,
      status: 400,
      message: err.message,
    });
  }

  // Default Error
  return res.status(500).json({
    success: false,
    status: 500,
    message: "Internal Server Error"
  });
};

export default errorHandler;