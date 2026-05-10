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

class AuthProxy {
  constructor(authStrategy) {
    this.authStrategy = authStrategy;
  }

  setAuthStrategy(authStrategy) {
    this.authStrategy = authStrategy;
  }

  async request(url, options) {
    const opts = options || {};
    const method = opts.method || "GET";
    const headers = Object.assign({}, opts.headers || {});

    if (this.authStrategy && this.authStrategy.addAuth) {
      this.authStrategy.addAuth(headers);
    }

    const finalOptions = Object.assign({}, opts, { method, headers });

    console.log("Request:", method, url);
    const response = await fetch(url, finalOptions);
    console.log("Response:", response.status);

    const data = await response.json();
    return data;
  }
}

async function run() {
  const url = "https://jsonplaceholder.typicode.com/posts/1";

  const proxy = new AuthProxy(new ApiKeyAuth("my-api-key"));
  const data1 = await proxy.request(url);
  console.log(data1);

  proxy.setAuthStrategy(new JwtAuth("my-jwt-token"));
  const data2 = await proxy.request(url);
  console.log(data2);

  proxy.setAuthStrategy(new OAuthAuth("my-oauth-token"));
  const data3 = await proxy.request(url);
  console.log(data3);
}

run();

