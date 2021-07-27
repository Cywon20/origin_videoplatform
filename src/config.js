const isPro = process.env.NODE_ENV === 'production'

module.exports = {
  hostdev: isPro ? window.location.protocol + '//' + window.location.host : 'http://ll.roslaunch.com:8070',
  hostname: isPro ? window.location.hostname : 'll.roslaunch.com',
}
