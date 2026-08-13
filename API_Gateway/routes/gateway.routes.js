const express = require("express");

const {
    createProxyMiddleware
} = require("http-proxy-middleware");

const services = require("../config/services");

const router = express.Router();


// =====================================================
// CAKE CATALOG SERVICE - 9001
// =====================================================

router.use(
    "/cakes",
    createProxyMiddleware({
        target: services.catalog,
        changeOrigin: true,

       pathRewrite: (path) => {
    return path.replace(/^\/cakes/, "/api/cakes");
},

        on: {
            proxyReq: (proxyReq, req) => {
                console.log(
                    `Gateway → Catalog: ${req.method} ${req.originalUrl}`
                );
            },

            proxyRes: (proxyRes, req) => {
                console.log(
                    `Catalog → Gateway: ${proxyRes.statusCode} ${req.originalUrl}`
                );
            },

            error: (error, req, res) => {
                console.error(
                    "Catalog Proxy Error:",
                    error.message
                );
            }
        }
    })
);


// =====================================================
// BASKET SERVICE - ORDER SERVICE :9002
// =====================================================

router.use(
    "/basket",
    createProxyMiddleware({
        target: services.order,
        changeOrigin: true,

        pathRewrite: (path) => {
    return path.replace(/^\/basket/, "/api/basket");
},

        on: {
            proxyReq: (proxyReq, req) => {
                console.log(
                    `Gateway → Basket: ${req.method} ${req.originalUrl}`
                );
            },

            proxyRes: (proxyRes, req) => {
                console.log(
                    `Basket → Gateway: ${proxyRes.statusCode} ${req.originalUrl}`
                );
            },

            error: (error, req, res) => {
                console.error(
                    "Basket Proxy Error:",
                    error.message
                );
            }
        }
    })
);


// =====================================================
// ORDER SERVICE - 9002
// =====================================================

router.use(
    "/order",
    createProxyMiddleware({
        target: services.order,
        changeOrigin: true,

        pathRewrite: (path) => {
    return path.replace(/^\/order/, "/api/order");
        },

        on: {
            proxyReq: (proxyReq, req) => {
                console.log(
                    `Gateway → Order: ${req.method} ${req.originalUrl}`
                );
            },

            proxyRes: (proxyRes, req) => {
                console.log(
                    `Order → Gateway: ${proxyRes.statusCode} ${req.originalUrl}`
                );
            },

            error: (error, req, res) => {
                console.error(
                    "Order Proxy Error:",
                    error.message
                );
            }
        }
    })
);


// =====================================================
// NOTIFICATION SERVICE - 9003
// =====================================================

router.use(
    "/notifications",
    createProxyMiddleware({
        target: services.notification,
        changeOrigin: true,

        pathRewrite: (path) => {
    return path.replace(/^\/notifications/, "/api/notifications");
        },

        on: {
            proxyReq: (proxyReq, req) => {
                console.log(
                    `Gateway → Notification: ${req.method} ${req.originalUrl}`
                );
            },

            proxyRes: (proxyRes, req) => {
                console.log(
                    `Notification → Gateway: ${proxyRes.statusCode} ${req.originalUrl}`
                );
            },

            error: (error, req, res) => {
                console.error(
                    "Notification Proxy Error:",
                    error.message
                );
            }
        }
    })
);


// =====================================================
// RATING SERVICE - 9004
// =====================================================

router.use(
    "/ratings",
    createProxyMiddleware({
        target: services.rating,
        changeOrigin: true,

        pathRewrite: (path) => {
    return path.replace(/^\/ratings/, "/api/ratings");
},

        on: {
            proxyReq: (proxyReq, req) => {
                console.log(
                    `Gateway → Rating: ${req.method} ${req.originalUrl}`
                );
            },

            proxyRes: (proxyRes, req) => {
                console.log(
                    `Rating → Gateway: ${proxyRes.statusCode} ${req.originalUrl}`
                );
            },

            error: (error, req, res) => {
                console.error(
                    "Rating Proxy Error:",
                    error.message
                );
            }
        }
    })
);


module.exports = router;