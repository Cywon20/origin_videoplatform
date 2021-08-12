<template>
  <div class="content">
    <!-- menuselected==2 Transfer Video -->
    <div>
      <iframe
        ref="transfervideo"
        width="100%"
        height="1000"
        src=""
        frameborder="no"
      ></iframe>
    </div>

    <!-- end of menuselected==2 Transfer Video -->
  </div>
</template>
<style scoped>
.content {
  padding: 0 !important;
}
</style>
<script>
import config from "../config";
export default {
  name: "TransferVideos",
  data() {
    return {};
  },

  mounted: function () {
    let parentDomain = window.location.hostname;
    document.domain = parentDomain;
    // this.$refs.transfervideo.src = config.hostdev + "/browsepy";
    this.$refs.transfervideo.src = config.hostminio;
  },
  methods: {},
};
</script>
