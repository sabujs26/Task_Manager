exports.successResponse = (res, data, message = "Success") => {
  res.json({
    status: "success",
    message,
    data
  });
};

exports.errorResponse = (res, message = "Error", code = 400) => {
  res.status(code).json({
    status: "error",
    message
  });
};
