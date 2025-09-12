const assert = require('bare-assert')

let suspended = false
let idled = false
let awake = false

Bare.on('exit', () => {
  assert(suspended, 'Should have suspended')
})
  .on('suspend', () => {
    console.log('emit suspend')
    suspended = true
    Bare.wakeup()
  })
  .on('idle', () => {
    console.log('emit idle')
    Bare.resume()
  })
  .on('resume', () => {
    console.log('emit resume')
    assert(suspended)
  })
  .on('wakeup', (deadline) => {
    console.log('emit wakeup')
    awake = true
  })

Bare.suspend()
