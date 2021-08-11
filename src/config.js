const isPro = process.env.NODE_ENV === 'production'


module.exports = {
  // hostdev: isPro ? window.location.protocol + '//' + window.location.host : 'http://ll.roslaunch.com:8070',
  hostdev: isPro ? window.location.protocol + '//' + window.location.host : 'http://16.162.19.196:8020',
  // hostdev: isPro ? window.location.protocol + '//' + window.location.host : 'http://127.0.0.1:9000',
  // hostdev: 'http://16.162.29.45:8020',
  hostname: isPro ? window.location.hostname : 'll.roslaunch.com',
}
