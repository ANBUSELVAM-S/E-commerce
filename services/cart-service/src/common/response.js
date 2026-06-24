class SuccessResponse {
  constructor(message, data = null, statusCode = 200, meta = null) {
    this.message = message;
    this.data = data;
    this.statusCode = statusCode;
    this.meta = meta;
  }

  send(res) {
    const responseBody = {
      success: true,
      message: this.message,
      data: this.data,
    };
    if (this.meta) {
      responseBody.meta = this.meta;
    }
    return res.status(this.statusCode).json(responseBody);
  }
}

class CreatedResponse extends SuccessResponse {
  constructor(message, data = null) {
    super(message, data, 201);
  }
}

module.exports = { SuccessResponse, CreatedResponse };
