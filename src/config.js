const isPro = process.env.NODE_ENV === 'production'


module.exports = {
  // hostdev: isPro ? window.location.protocol + '//' + window.location.host : 'http://ll.roslaunch.com:8070',
  hostdev: isPro ? window.location.protocol + '//' + window.location.host : 'http://18.162.96.177:8020',
  // hostdev: isPro ? window.location.protocol + '//' + window.location.host : 'http://172.20.125.63:9000',
  // hostminio: isPro ? window.location.protocol + '//' + window.location.host : 'http://18.162.96.177:8025',
  hostminio: isPro ? window.location.protocol + '//' + window.location.host : 'http://172.23.205.186:8025',
  // hostdev: 'http://16.162.29.45:8020',
  hostname: isPro ? window.location.hostname : 'll.roslaunch.com',
}
