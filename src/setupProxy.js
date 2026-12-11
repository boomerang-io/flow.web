const { createProxyMiddleware } = require("http-proxy-middleware");
const portForwardMap = require("./setupPortForwarding");
const REACT_APP_PORT_FORWARD = process.env.REACT_APP_PORT_FORWARD;

module.exports = function (app) {
  if (REACT_APP_PORT_FORWARD) {
    Object.entries(portForwardMap).forEach(([path, port]) => {
      if (!path) {
        return;
      }
      app.use((req, res, next) => {
        req.headers["Authorization"] = `Bearer ${process.env.REACT_APP_JWT}`;
        next();
        return;
      });
      app.use(
        path,
        createProxyMiddleware({
          target: `http://localhost:${port}`,
          changeOrigin: true,
        })
      );
    });
  }
};
