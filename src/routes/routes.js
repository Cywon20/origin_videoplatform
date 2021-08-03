import DashboardLayout from '../layout/DashboardLayout.vue'
// GeneralViews
import NotFound from '../pages/NotFoundPage.vue'

// Admin pages
import Overview from 'src/pages/Overview.vue'
import TableList from 'src/pages/TableList.vue'
import Typography from 'src/pages/Typography.vue'
import Icons from 'src/pages/Icons.vue'
import Maps from 'src/pages/Maps.vue'
import Notifications from 'src/pages/Notifications.vue'
import Upgrade from 'src/pages/Upgrade.vue'
import VideoAssets from 'src/pages/VideoAssets.vue'
import TransferVideos from 'src/pages/TransferVideos.vue'
import CompareVideo from 'src/pages/CompareVideo.vue'
import CalculateVMAF from 'src/pages/CalculateVMAF.vue'
import VideoStatistics from 'src/pages/VideoStatistics.vue'
import StreamingTest from 'src/pages/StreamingTest.vue'




const routes = [
  {
    path: '/',
    component: DashboardLayout,
    redirect: '/admin/VideoAssets',
    meta: {
      keepAlive: true
    }
  },
  {
    path: '/admin',
    component: DashboardLayout,
    redirect: '/admin/VideoAssets',
    meta: {
      keepAlive: true
    },
    children: [
      {
        path: 'VideoAssets',
        name: 'VideoAssets',
        component: VideoAssets,
        meta: {
          keepAlive: true
        }
      },
      {
        path: 'TransferVideos',
        name: 'TransferVideos',
        component: TransferVideos,
        meta: {
          keepAlive: true
        }
      },
      {
        path: 'CompareVideo',
        name: 'CompareVideo',
        component: CompareVideo,
        meta: {
          keepAlive: true
        }
      },
      {
        path: 'CalculateVMAF',
        name: 'CalculateVMAF',
        component: CalculateVMAF,
        meta: {
          keepAlive: true
        }
      },
      {
        path: 'VideoStatistics',
        name: 'VideoStatistics',
        component: VideoStatistics,
        meta: {
          keepAlive: true
        }
      },
      {
        path: 'icons',
        name: 'Icons',
        component: Icons,
        meta: {
          keepAlive: true
        }
      },
      {
        path: 'StreamingTest',
        name: 'StreamingTest',
        component: StreamingTest,
        meta: {
          keepAlive: true
        }
      },
      {
        path: 'notifications',
        name: 'Notifications',
        component: Notifications,
        meta: {
          keepAlive: true
        }
      },
      {
        path: 'upgrade',
        name: 'Upgrade to PRO',
        component: Upgrade,
        meta: {
          keepAlive: true
        }
      }
    ]
  },
  { path: '*', component: NotFound }
]

/**
 * Asynchronously load view (Webpack Lazy loading compatible)
 * The specified component must be inside the Views folder
 * @param  {string} name  the filename (basename) of the view to load.
function view(name) {
   var res= require('../components/Dashboard/Views/' + name + '.vue');
   return res;
};**/

export default routes
