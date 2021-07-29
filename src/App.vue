<template>
  <div :class="{ 'nav-open': $sidebar.showSidebar }">
    <!-- <notifications></notifications> -->
    <!-- <transition name="slide-fade"> -->
    <router-view></router-view>
    <!-- </transition> -->
  </div>
</template>


<style>
#app {
  font-family: Helvetica, sans-serif;
  margin-left: 10%;
  width: 80%;
  align: center;
  /* text-align: center; */
}

.el-container {
  margin: 0 auto;
}

.el-header {
  margin: 0 auto;
  width: 1360px;
  height: 90px;
  /* float:left; */
  /* position:absolute; */
  /* margin-left:13%; */
  /* margin-right:13%; */
  background-color: #ffffff;
}

.header {
  width: 1310px;
  height: 88px;
  box-shadow: 0px 1px 1px 0 rgba(19, 19, 19, 0.15);
  background-color: #ffffff;
}

.el-aside {
  width: 195px !important;
  height: 823px;
  float: left;
  /* position:absolute; */
  margin-top: 50px;
  /* margin-left:13%; */
  background-color: #ffffff;
}

.el-main {
  float: left;
  /* position:relative;  */
  margin-top: 50px;
  margin-left: 0;
  margin-right: 13%;
  width: 1115px !important;
  background-color: #f9f9f9;
  color: #333;
}

.Transcoding {
  width: 300px;
  height: 8px;
  margin: 0;
  font-family: SourceSansPro;
  font-size: 12px;
  font-weight: normal;
  font-style: normal;
  font-stretch: normal;
  line-height: normal;
  letter-spacing: normal;
  text-align: left;
  color: #000000;
}

.menuvertical {
  width: 190px;
  background-color: #ffffff;
}

.Compare {
  width: 500px;
  height: 22px;
  margin-top: 0;
  font-family: Roboto;
  font-size: 24px;
  font-weight: 500;
  font-style: normal;
  font-stretch: normal;
  line-height: normal;
  letter-spacing: normal;
  text-align: left;
  color: #000000;
}

.videoname {
  width: 70px;
  height: 11px;
  font-family: SourceSansPro;
  font-size: 12px;
  font-weight: normal;
  font-style: normal;
  font-stretch: normal;
  line-height: normal;
  letter-spacing: normal;
  text-align: left;
  color: #7a7979;
  display: inline;
}

.videoID {
  width: 100px;
  height: 9px;
  font-family: SourceSansPro;
  font-size: 12px;
  font-weight: normal;
  font-style: normal;
  font-stretch: normal;
  line-height: normal;
  letter-spacing: normal;
  text-align: left;
  color: #7a7979;
  display: inline;
}

.tabdiv {
  width: 1020px;
  height: 880px;
  padding-left: 40px;
  padding-right: 15px;
  padding-top: 20px;
  /* box-shadow: 2px 2px 3px 2px rgba(19, 19, 19, 0.15); */
}

.dialogdiv {
  width: 860px;
  height: 700px;
  padding-left: 20px;
  padding-right: 15px;
  padding-top: 20px;
  /* box-shadow: 2px 2px 3px 2px rgba(19, 19, 19, 0.15); */
}

.searchroot {
  width: 400px;
}

.searchfile {
  width: 400px;
  /* float:right; */
}

.assetfilediv {
  overflow: auto;
  float: left;
  margin-top: 60px;
  margin-left: 40px;
  /* padding:10px; */
  box-shadow: 1px 1px 1px 2px rgba(19, 19, 19, 0.15);
  background: #fff;
  border-radius: 5px;
  width: 360px;
  height: 500px;
}

.assetedfilediv {
  overflow: auto;
  float: left;
  margin-top: 60px;
  margin-left: 90px;
  /* padding:10px; */
  box-shadow: 1px 1px 1px 2px rgba(19, 19, 19, 0.15);
  background: #fff;
  border-radius: 5px;
  width: 360px;
  height: 500px;
}

.assetfolder {
  width: 655px;
  margin-left: 30px;
}

.assetnamediv {
  position: absolute;
  width: 300px;
  padding-left: 10px;
  padding-top: 10px;
}

.assetnameinput {
  width: 330px;
}

.assetpdiv {
  box-shadow: 0px 1px 1px 0 rgba(19, 19, 19, 0.15);
  padding-left: 15px;
  padding-top: 3px;
  height: 50px;
  background: #f3f3f3;
}

.viewer-move {
  width: 1280px !important;
  height: 720px !important;
  /* position: absolute !important; */
  top: 50% !important;
  left: 50% !important;
  transform: translate(-50%, -50%) !important;
  margin: auto !important;
  /* align:center; */
  /* margin-left:100px !important;
  margin-top:30px !important; */
}

.viewer-container.viewer-backdrop.viewer-fixed.viewer-fade.viewer-in {
  background: #000000 !important;
  /* display:flex !important;
  margin:0 ! important; */
  /* width:1280px !important;
  height:720px !important; */
  /* align:center !important; */
  /* margin:0 auto !important; */

  /* display: table-cell !important; 
  vertical-align: middle !important; */
  /* vertical-align:middle; */
}

.summary-td {
  text-align: center;
}

/*#vis_session_summary > div {
    margin-top: 16px;
}
*/
/* 
.vjs-tech{
    width:100% !important;
    height:100% !important;
} */
/* .vjs-modal-dialog{
    width:404px !important;
    height:227px !important;
} */
/* .choosefilediv{
  margin-top:150px;
} */
</style>

<style lang="scss">
.vue-notifyjs.notifications {
  .list-move {
    transition: transform 0.3s, opacity 0.4s;
  }
  .list-item {
    display: inline-block;
    margin-right: 10px;
  }
  .list-enter-active {
    transition: transform 0.2s ease-in, opacity 0.4s ease-in;
  }
  .list-leave-active {
    transition: transform 1s ease-out, opacity 0.4s ease-out;
  }

  .list-enter {
    opacity: 0;
    transform: scale(1.1);
  }
  .list-leave-to {
    opacity: 0;
    transform: scale(1.2, 0.7);
  }
}
</style>
