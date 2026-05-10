class ApiKeyAuth {
  constructor(key) {
    this.key = key;
  }

  addAuth(headers) {
    headers["x-api-key"] = this.key;
  }
}

class JwtAuth {
  constructor(token) {
    this.token = token;
  }

  addAuth(headers) {
    headers.Authorization = "Bearer " + this.token;
  }
}

class OAuthAuth {
  constructor(token) {
    this.token = token;
  }

  addAuth(headers) {
    headers.Authorization = "Bearer " + this.token;
  }
}

