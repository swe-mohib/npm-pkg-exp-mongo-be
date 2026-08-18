class ApiResponse {
  static success(res, { statusCode = 200, message = 'Success', data = null }) {
    return res.status(statusCode).json({ success: true, message, data });
  }

  static created(res, { message = 'Created successfully', data = null }) {
    return res.status(201).json({ success: true, message, data });
  }
}

export default ApiResponse;
