const { join } = require('path')
module.exports = {
  cacheDirectory: join(process.cwd(), '.cache', 'puppeteer'),
}
