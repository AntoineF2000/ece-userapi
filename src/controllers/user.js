const db = require('../dbClient')

module.exports = {
  create: (user, callback) => {
    // Check parameters
    if(!user.username)
      return callback(new Error("Wrong user parameters"), null)
    // Create User schema
    const userObj = {
      firstname: user.firstname,
      lastname: user.lastname,
    }
    // Save to DB
    // TODO check if user already exists
    db.hmset(user.username, userObj, (err, res) => {
      if (err) return callback(err, null)
      callback(null, res) // Return callback
    })
  },
  get: (username, callback) => {
    // Check parameters
    if (!username)
      return callback(new Error("Username must be provided"), null)
    // Get user from DB
    db.hgetall(username, (err, res) => {
      if (err) return callback(err, null)
      // Check if user exists
      if (res === null || Object.keys(res).length === 0)
        return callback(new Error("User not found"), null)
      callback(null, res)
    })
  }
}
