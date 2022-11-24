class BinotifyError extends Error {
  httpCode: number;
  constructor(message: string, httpCode: number) {
    super(message);
    this.httpCode = httpCode;
  }
}

class LoginError extends BinotifyError {
  constructor() {
    super("Invalid username or password", 401);
  }
}

class UnauthenticatedError extends BinotifyError {
  constructor() {
    super("Unauthenticated", 401);
  }
}

class PermissionDeniedError extends BinotifyError {
  constructor() {
    super("Permission Denied", 403);
  }
}

class UserNotVerifiedError extends BinotifyError {
  constructor() {
    super("User not verified", 401);
  }
}
class UserExist extends BinotifyError {
  constructor() {
    super("Username has already been taken", 401);
  }
}

class TokenExpiredError extends BinotifyError {
  constructor() {
    super("Session expired", 401);
  }
}


class BadRequestError extends BinotifyError {
  constructor(message: string = "") {
    if (message) {
      super("Bad Request : " + message, 400);
    } else {
      super("Bad Request", 400);
    }
  }
}


class APIError extends BinotifyError {
  constructor() {
    super("API Error", 500);
  }
}

export default {
  BinotifyError,
  LoginError,
  UnauthenticatedError,
  PermissionDeniedError,
  TokenExpiredError,
  BadRequestError,
  UserNotVerifiedError,
  APIError,
  UserExist,
};



