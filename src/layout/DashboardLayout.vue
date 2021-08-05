<template>
  <div class="wrapper">
    <side-bar>
      <mobile-menu slot="content"></mobile-menu>
      <sidebar-link to="/admin/VideoAssets">
        <i class="nc-icon nc-bullet-list-67"></i>
        <p>Video Assets</p>
      </sidebar-link>
      <sidebar-link to="/admin/TransferVideos">
        <i class="nc-icon nc-cloud-upload-94"></i>
        <p>Transfer Videos</p>
      </sidebar-link>
      <sidebar-link to="/admin/CompareVideo">
        <i class="nc-icon nc-tap-01"></i>
        <p>Compare Videos</p>
      </sidebar-link>
      <sidebar-link to="/admin/CalculateVMAF">
        <i class="nc-icon nc-paper-2"></i>
        <p>Calculate VMAF</p>
      </sidebar-link>
      <sidebar-link to="/admin/VideoStatistics">
        <i class="nc-icon nc-ruler-pencil"></i>
        <p>Video Statistics</p>
      </sidebar-link>

      <!-- <sidebar-link to="/admin/maps">
        <i class="nc-icon nc-pin-3"></i>
        <p>Maps</p>
      </sidebar-link> -->
      <sidebar-link to="/admin/StreamingTest">
        <i class="nc-icon nc-preferences-circle-rotate"></i>
        <p>Streaming Test</p>
      </sidebar-link>
      <!-- <sidebar-link to="/admin/icons">
        <i class="nc-icon nc-air-baloon"></i>
        <p>Icons</p>
      </sidebar-link> -->
    </side-bar>
    <div class="main-panel">
      <top-navbar></top-navbar>

      <dashboard-content @click="toggleSidebar"> </dashboard-content>

      <content-footer></content-footer>
    </div>
  </div>
</template>
<style lang="scss">
</style>
<script>
import TopNavbar from "./TopNavbar.vue";
import ContentFooter from "./ContentFooter.vue";
import DashboardContent from "./Content.vue";
import MobileMenu from "./MobileMenu.vue";
export default {
  components: {
    TopNavbar,
    ContentFooter,
    DashboardContent,
    MobileMenu,
  },
  methods: {
    toggleSidebar() {
      if (this.$sidebar.showSidebar) {
        this.$sidebar.displaySidebar(false);
      }
    },
  },
};
</script>
