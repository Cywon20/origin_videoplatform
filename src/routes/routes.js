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
    redirect: '/admin/VideoAssets'
  },
  {
    path: '/admin',
    component: DashboardLayout,
    redirect: '/admin/VideoAssets',
    children: [
      {
        path: 'VideoAssets',
        name: 'VideoAssets',
        component: VideoAssets
      },
      {
        path: 'TransferVideos',
        name: 'TransferVideos',
        component: TransferVideos
      },
      {
        path: 'CompareVideo',
        name: 'CompareVideo',
        component: CompareVideo
      },
      {
        path: 'CalculateVMAF',
        name: 'CalculateVMAF',
        component: CalculateVMAF
      },
      {
        path: 'VideoStatistics',
        name: 'VideoStatistics',
        component: VideoStatistics
      },
      {
        path: 'icons',
        name: 'Icons',
        component: Icons
      },
      {
        path: 'StreamingTest',
        name: 'StreamingTest',
        component: StreamingTest
      },
      {
        path: 'notifications',
        name: 'Notifications',
        component: Notifications
      },
      {
        path: 'upgrade',
        name: 'Upgrade to PRO',
        component: Upgrade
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
