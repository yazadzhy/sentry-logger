const logger = require('./sentry-logger')

logger.initSentry({
    dsn: process.env.SENTRY_DSN,
    environment: process.env.SENTRY_ENV,
    serviceName: "test-service",
    delay: 500
})

setTimeout(() => {
    console.error(new Error('Test Error'))
}, 250)

console.error(new Error('Test Error'))

for (let i = 1; i <= 5; i++) {
    console.error("Throttle test: This should appear only once")
}