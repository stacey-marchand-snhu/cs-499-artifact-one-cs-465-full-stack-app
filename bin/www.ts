#!/usr/bin/env ts-node
/**
 * File: www.ts
 * Author: Stacey Marchand
 * Class: SNHU CS-499 Capstone
 * Purpose: HTTP server entry point that reads the port from the environment,
 *          creates the Express server, and attaches error and listening event handlers.
 */
import 'dotenv/config'
import app from '../app'
import http from 'http'
import debugLib from 'debug'

const debug = debugLib('cs465-fullstack:server')

// Normalize a port into a number, string, or false.
function normalizePort(val: string): number | string | false {
  const portNum = parseInt(val, 10)
  if (isNaN(portNum)) return val // named pipe
  if (portNum >= 0) return portNum // port number
  return false
}

// Get port from environment and store in Express.
const port = normalizePort(process.env.PORT ?? '3000')
app.set('port', port)

// Create HTTP server.
const server = http.createServer(app)

// Event listener for HTTP server "error" event.
function onError(error: NodeJS.ErrnoException): void {
  if (error.syscall !== 'listen') throw error

  const bind = typeof port === 'string' ? `Pipe ${port}` : `Port ${port}`

  switch (error.code) {
    case 'EACCES':
      console.error(`${bind} requires elevated privileges`)
      process.exit(1)
      break
    case 'EADDRINUSE':
      console.error(`${bind} is already in use`)
      process.exit(1)
      break
    default:
      throw error
  }
}

// Event listener for HTTP server "listening" event.
function onListening(): void {
  const addr = server.address()
  const bind = typeof addr === 'string' ? `pipe ${addr}` : `port ${addr?.port}`
  debug(`Listening on ${bind}`)
}

// Listen on provided port, on all network interfaces.
server.listen(port)
server.on('error', onError)
server.on('listening', onListening)
