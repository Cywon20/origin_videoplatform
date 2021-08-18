<template>
  <div class="content">
    <!-- <video
      id="example_video"
      width="800"
      height="500"
      class="video-js vjs-default-skin "
      controls
      poster=""
    >

      <source
        src="../../public/testVideo.mp4"
        type="video/mp4"
      >
    </video> -->
    <!--3 Compare Videos -->
    <!-- images -->

    <div v-show="imgsrcs.length > 0" class="topImages">
      <viewer class="myviewer" ref="myviewer" :images="imgsrcs">
        <img
          v-for="(imgsrc, index) in imgsrcs"
          :src="imgsrc"
          :key="imgsrc"
          :alt="imgnames[index]"
          :title="imgnames[index]"
          style="width: 160px; height: 90px; margin-left: 20px"
          @onerror="frameimgerror"
        />
      </viewer>
      <div class="comparePic_btns inputbox">
        <a-input
          addon-before="second:"
          style="width: 30%"
          v-model="second"
          v-on:change="changeSecond"
        />
        <a-input
          addon-before="frame:"
          style="width: 30%"
          v-model="Videoframeindex"
          v-on:change="changeFrame"
        />
        <a-button type="primary" icon="search" v-on:click="searchForFrame"
          >search</a-button
        >
      </div>
      <div class="comparePic_btns">
        <a-button type="primary" icon="step-backward" v-on:click="preFrame"
          >pre frame</a-button
        >
        <a-button type="primary" icon="step-forward" v-on:click="postFrame"
          >next frame</a-button
        >
        <a-button type="primary" icon="fast-backward" v-on:click="presec"
          >pre sec</a-button
        >
        <a-button type="primary" icon="fast-forward" v-on:click="postsec"
          >next sec</a-button
        >
      </div>
    </div>

    <!-- end of images -->

    <!-- btns -->
    <div class="compareVideo_btns">
      <a-button
        type="primary"
        icon="file-add"
        style="display: flex; align-items: center; justify-content: center"
        v-on:click="dialogFormVisible = true"
      >
        choose file
      </a-button>
      <a-button
        type="primary"
        icon="zoom-in"
        style="
          display: flex;
          align-items: center;
          justify-content: center;
          margin-left: 5%;
        "
        v-on:click="zoominvideo"
      >
        zoom in video
      </a-button>
      <a-button
        type="primary"
        icon="zoom-out"
        style="
          display: flex;
          align-items: center;
          justify-content: center;
          margin-left: 5%;
        "
        v-on:click="zoomoutvideo"
      >
        zoom out video
      </a-button>
      <a-button
        v-show="loadVideo"
        type="primary"
        icon="play-square"
        style="
          display: flex;
          align-items: center;
          justify-content: center;
          margin-left: 5%;
        "
        v-on:click="openVideoWeb"
      >
        compare in website
      </a-button>
    </div>
    <!-- end of btns -->

    <div class="tabdiv">
      <div class="center_middle">
        <!-- <a-spin
          tip="Loading..."
          :spinning="!loadVideo"
          style="margin-bottom:20px;"
        >
        </a-spin> -->
        <iframe
          id="compareTwoVideo"
          ref="compareTwoVideo"
          name="compareTwoVideo"
          width="1000px"
          height="562px"
          :src="compareTwoVideoSrc"
        ></iframe>
      </div>
      <!-- tabs of VMAF,PSNR,SSIM,MS-SSIM -->
      <div class="tabs_VPSM">
        <a-tabs default-active-key="vmaf" type="card" v-model="chosencanvas">
          <!-- VMAF -->
          <a-tab-pane key="vmaf" tab="VMAF" :forceRender=true>
            <div
              class="input_number"
              v-show="selectnumber==true"
            >
              <!-- <a-tooltip>
                <template slot="title">
                  select subsample
                </template>
                <a-input-number
                  v-model="nsubsample"
                  @change="changesubsample"
                  :min="1"
                  :max="25"
                  label="nsubsample"
                />
              </a-tooltip> -->
              <!-- <span style="font-size:22px; margin:0 10px;"> / </span> -->
              <!-- <a-tooltip>
                <template slot="title">
                  select fps
                </template>
                <a-input-number
                  v-model="fps"
                  @change="changefps"
                  :min="1"
                  :max="30"
                  label="fps"
                />
              </a-tooltip> -->
            </div>
            <!-- draw VMAF -->
            <div ref="vmafdiv">
              <div class="center_middle">
                <!-- <a-spin
                  tip="Loading..."
                  :spinning="loadcanvas"
                  style="margin-bottom: 20px"
                >
                </a-spin> -->
                <div id="vmaf_curve" style="width:1700px; height:720px;"></div>
              </div>
              <canvas
                ref="vmafline"
                v-on:dblclick="clickcanvas($event,0)"
              ></canvas>
            </div>
            <!-- end of draw VMAF -->
            <!-- prev_next btns -->
            <div class="prev_next_btns" v-if="selectedbutton == true">
              <!-- previous/next page btn -->
              <a-button-group>
                <a-button
                  type="primary"
                  style="
                    display: flex;
                    align-items: center;
                    justify-content: center;
                  "
                  v-on:click="previous(0)"
                >
                  <a-icon type="caret-left" />previous page
                </a-button>
                <a-button
                  type="primary"
                  style="
                    display: flex;
                    align-items: center;
                    justify-content: center;
                  "
                  v-on:click="next(0)"
                >
                  next page
                  <a-icon type="caret-right" />
                </a-button>
              </a-button-group>
              <!-- end of previous/next page btn -->

              <!-- previous/next frame btn -->
              <a-button-group style="margin-left: 100px">
                <a-button
                  type="primary"
                  style="
                    display: flex;
                    align-items: center;
                    justify-content: center;
                  "
                  v-on:click="previouspoint(0)"
                >
                  <a-icon type="caret-left" />previous frame
                </a-button>
                <a-button
                  type="primary"
                  style="
                    display: flex;
                    align-items: center;
                    justify-content: center;
                  "
                  v-on:click="nextpoint(0)"
                >
                  next frame
                  <a-icon type="caret-right" />
                </a-button>
              </a-button-group>
              <!-- end of previous/next point btn -->
            </div>
            <!-- end of prev_next btns -->
          </a-tab-pane>
          <!-- end of VMAF -->

          <!-- PSNR -->
          <a-tab-pane key="psnr" tab="PSNR" :forceRender=true>
            <div ref="psnrdiv">
              <div class="center_middle">
                <a-spin
                  tip="Loading..."
                  :spinning="loadcanvas"
                  style="margin-bottom: 20px"
                >
                </a-spin>
              </div>
              <canvas
                ref="psnrline"
                v-on:dblclick="clickcanvas($event, 1)"
              ></canvas>
            </div>
          </a-tab-pane>
          <!-- end of PSNR -->

          <!-- SSIM -->
          <a-tab-pane key="ssim" tab="SSIM" :forceRender=true>
            <div ref="ssimdiv">
              <div class="center_middle">
                <a-spin
                  tip="Loading..."
                  :spinning="loadcanvas"
                  style="margin-bottom: 20px"
                >
                </a-spin>
              </div>
              <canvas
                ref="ssimline"
                v-on:dblclick="clickcanvas($event, 2)"
              ></canvas>
            </div>
          </a-tab-pane>
          <!-- end of SSIM -->
          <!-- MS-SSIM -->
          <a-tab-pane key="ms-ssim" tab="MS-SSIM" :forceRender=true>
            <div ref="msssimdiv">
              <div class="center_middle">
                <a-spin
                  tip="Loading..."
                  :spinning="loadcanvas"
                  style="margin-bottom: 20px"
                >
                </a-spin>
              </div>
              <canvas
                ref="msssimline"
                v-on:dblclick="clickcanvas($event, 3)"
              ></canvas>
            </div>
          </a-tab-pane>
          <!-- end of MS-SSIM -->
        </a-tabs>
      </div>
      <!-- end of tabs of VMAF,PSNR,SSIM,MS-SSIM -->

      <div>
        <canvas
          v-show="chosencanvas == 'first'"
          ref="partoflinevmaf"
          v-on:dblclick="clickselected($event)"
        ></canvas>
      </div>
      <div>
        <canvas
          v-show="chosencanvas == 'second'"
          ref="partoflinepsnr"
          v-on:dblclick="clickselected($event)"
        ></canvas>
      </div>
      <div>
        <canvas
          v-show="chosencanvas == 'third'"
          ref="partoflinessim"
          v-on:dblclick="clickselected($event)"
        ></canvas>
      </div>
    </div>

    <!-- end of 3 Compare Videos -->

    <!-- 3点了"choose file"后出现的 -->
    <div>
      <a-modal
        :visible.sync="dialogFormVisible"
        title="Choose File"
        okText="Submit"
        width="70%"
        @cancel="dialogFormVisible = false"
        @ok="
          dialogFormVisible = false;
          onSubmit();
        "
      >
        <div class="right_btn">
          <template>
            <a-tooltip>
              <template slot="title"> Refresh Assets </template>
              <a-button
                icon="reload"
                shape="circle"
                type="primary"
                @click="refreshTableData"
              />
            </a-tooltip>
          </template>
        </div>
        <a-tabs default-active-key="byassetid" v-model="choosefiletab">
          <!-- By Asset Name -->
          <a-tab-pane key="byassetid">
            <span slot="tab">
              <a-icon type="smile" style="vertical-align: baseline" />
              By Asset Name
            </span>
            <a-table
              :data-source="tabledata"
              rowKey="id"
              :rowSelection="{
                selectedRowKeys: selectedRowKeys,
                onChange: onSelectChange,
                type: 'radio',
              }"
            >
              <a-table-column dataIndex="radio" title="Asset Name">
              </a-table-column>
              <a-table-column title="Asset files">
                <template slot-scope="scope">
                  <div class="by_assets_name_checkbox">
                    <a-checkbox-group
                      :options="scope.files[0]"
                      v-model="checkedassetname[scope.id]"
                      style="display: flex; flex-wrap: wrap"
                      v-on:change="changeassetcheckbox(scope.id)"
                    >
                    </a-checkbox-group>
                  </div>
                </template>
              </a-table-column>
              <a-table-column title="Action">
                <template slot-scope="scope">
                  <a @click="geturl(scope.id)">share link</a>
                </template>
              </a-table-column>
            </a-table>
          </a-tab-pane>
          <!-- end of By Asset Name -->

          <!-- By Remote Dir -->
          <a-tab-pane key="byremotedir">
            <span slot="tab">
              <a-icon type="cloud" style="vertical-align: baseline" />
              By Remote Dir
            </span>
            <div class="center_middle">
              <span class="text_left">Work Dir:</span>
              <a-input-search
                id="choosefileid"
                style="width: 80%"
                placeholder="search file root"
                v-on:focus="showchoosefile"
                v-model="fileroot"
                :enter-button="filerootstate"
                size="large"
                @search="changefileroot"
                :disabled="updatescorefiles"
              />
            </div>
            <div
              class="center_middle"
              v-show="divfileVisible == true"
              style="margin-top: 20px"
            >
              <iframe
                id="choosefileiframe"
                ref="choosefileiframe"
                name="choosefileiframe"
                width="90%"
                height="320px"
                :src="choosefilesrc"
              ></iframe>
            </div>
            <div class="center_middle" style="margin-top: 30px">
              <span class="text_left">Search:</span>
              <a-input
                placeholder="Filter Score Files"
                v-model="searchcontent"
                v-on:input="changesearchcontent"
                size="large"
                style="width: 80%"
              >
                <a-icon slot="prefix" type="search" />
              </a-input>
            </div>
            <div class="center_middle">
              <a-spin
                tip="Loading..."
                :spinning="loadscorefiles"
                style="margin-top: 30px; margin-bottom: 20px"
              >
              </a-spin>
            </div>
            <div
              class="center_middle"
              style="margin-top: 30px; align-items: baseline"
            >
              <span class="text_left">Chosen Files:</span>
              <div style="width: 80%">
                <a-tag
                  style="margin-left: 10px; margin-bottom: 5px"
                  v-for="tag in checkedremotenames"
                  :key="tag"
                  closable
                  :disable-transitions="false"
                  type="success"
                  @close="closechosenfiletag(tag)"
                  >{{ tag }}</a-tag
                >
              </div>
            </div>

            <div
              class="center_middle"
              style="margin-top: 30px; align-items: baseline"
            >
              <span class="text_left">Score Files:</span>
              <a-checkbox-group
                :options="tablescorefiles"
                v-model="checkedremotenames"
                style="width: 80%; display: flex; flex-wrap: wrap"
              >
              </a-checkbox-group>
            </div>
          </a-tab-pane>
          <!--end of  By Remote Dir -->
        </a-tabs>
      </a-modal>
    </div>
  </div>
</template>

<script>
import config from "../config";
import * as echarts from 'echarts'
export default {
  name: "CompareVideo",
  data() {
    return {
      compareTwoVideoSrc: "http://18.162.96.177:8022/",
      loadVideo: false,
      second: 0,
      Videoframeindex: 0,
      selectedRowKeys: [],
      currentID: -1,
      tabledata: [],
      processing: false,
      selectnumber: false,
      selectedbutton: false,
      fps: "25",
      nsubsample: "25",
      options: [],
      imgnames: [],
      filerootstate: "Choose",
      divfileVisible: false,
      choosefilesrc: "",
      videonum: "",
      subsample: "",
      getimageflag: "",
      player1: "",
      player2: "",
      updatescorefiles: false,
      loadcanvas: false,
      loadscorefiles: false,
      zoomflag: "zoomin",
      videodialogvisible: false,
      addassetfiledialog: false,
      tablescorefiles: [],
      tableassetedfiles: [],
      assetradio: "",
      assetnamelist: [],
      assetfilelist: [],
      assetname: "",
      chosencanvas: "first",
      dialogFormVisible: false,
      scorefilenames: [],
      checkednames: [],
      checkedremotenames: [],
      vmaf: [],
      psnr: [],
      ssim: [],
      ms_ssim: [],
      v_meanlist: [],
      h_meanlist: [],
      videoNum: [],
      len: [],
      imgsrcs: [
        // "1.jpeg", "2.jpeg", "3.jpeg", "4.jpeg"
      ],
      imgblobs: [],
      imgloading: {},
      clickedIndex: [],
      charts: [],
      video1: [],
      video2: [],
      videoname: [],
      fileroot: "",
      searchcontent: "",
      choosefiletab: "byassetid",
      checkedassetname: [],
      partchartvmaf: [],
      partchartpsnr: [],
      partchartssim: [],
      linecolors: [],
      clickedoverall: [],
      vmafChart:'',
      // TODO: vmaf表格线条超过4条可能会报错。
      color:["#19CAAD", "#0097E9", "#F4606C", "#D1BA74"],
    };
  },

  mounted: function () {
    this.Videoframeindex = 0;
    this.second = 0;
    let parentDomain = window.location.hostname;
    document.domain = parentDomain;
    // this.player1 = videojs("videoa");
    // this.player2 = videojs("videob");

    this.choosefilesrc = config.hostdev + "/choosefileapp";
    this.getfileroot();
    window.vue = this;

    if (this.scorefilenames.length == 0) {
      this.scorefiles();
    }
    if (this.tabledata.length == 0) {
      this.getassetfiles();
    }

    var _this = this;
    document.onkeydown = function (e) {
      let key = window.event.keyCode;
      var viewing = 0;
      if (key == 37 && _this.processing == false) {
        //left
        if (_this.$refs.myviewer.$viewer.fulled == true) {
          viewing = 1;
          _this.processing = true;
        }
        _this.previouspoint(0);
        if (viewing == 1) {
          setTimeout(() => {
            _this.$refs.myviewer.$viewer.view();
            _this.processing = false;
          }, 200);
        }
      }
      if (key == 39 && _this.processing == false) {
        //right
        if (_this.$refs.myviewer.$viewer.fulled == true) {
          viewing = 1;
          _this.processing = true;
        }
        _this.nextpoint(0);
        if (viewing == 1) {
          setTimeout(() => {
            _this.$refs.myviewer.$viewer.view();
            _this.processing = false;
          }, 200);
        }
      }
    };
    // console.log("tabledata:");
    // console.log(this.tabledata);
    // console.log("videos");
    // console.log(parent.frames["compareTwoVideo"].position);
    window.addEventListener("message", this.handelVideo);
  },
  methods: {
  refreshTableData() {
      console.log("hi");
      this.tabledata = [];
      this.getassetfiles();

    console.log("tabledata:");
    console.log(this.tabledata);


    this.vmafChart = echarts.init(document.getElementById('vmaf_curve'))
    this.vmafChart.setOption(this.getChartOption('vmaf curve', { data: [], number: 0, len: 0 }))
    this.vmafChart.on('click', e => {
      // if (e.componentType === 'series') {
      //   // this.vmaf = e.data[0]
      //   console.log(e.data)
      //   // this.changeCrf(false)
      // }
      console.log("vmafChart E:")
      console.log(e)
    })
  },
    getChartSeries(title, datas, number, len) {
      var series = []
      for (let i=0; i<number; i++) {
        var data = []
        for (let j=0; j<len; j++) {
          data.push([ j,(datas[j+i*len]) ])
        }
        series.push({
          name:title[i],
          type:'line',
          lineStyle: {
            normal:{
              color:this.color[i]
            }
          },
          data:data,
          showSymbol:false,
          sampling:'average',
          showAllSymbol:false,
        })
      }
      return series
    },
    getChartOption (title, { data, number, len }) {
      return {
        animation: false,
        title: {
          text: title
        },
        tooltip: {
          trigger: 'axis',
          axisPointer: {
            type: 'cross',
            snap: true
          }
        },
        toolbox: {
          trigger: 'axis',
          feature: {
            dataZoom: {
            }
          }
        },
        color:this.color,
        legend: {
          data: ['1','2']
        },
        xAxis: {
          type: 'value'
        },
        yAxis: {
          type: 'value',
          max: 105,
          scale: true,
        },
        dataZoom: [
          {
            type: 'slider',
            xAxisIndex: 0,
            filterMode: 'none'
          },
          {
              type: 'slider',
              yAxisIndex: 0,
              filterMode: 'none'
          },
          {
              type: 'inside',
              xAxisIndex: 0,
              filterMode: 'none'
          },
          {
              type: 'inside',
              yAxisIndex: 0,
              filterMode: 'none'
          }
        ],
        series: this.getChartSeries(['1','2'], data, number, len)
      }
    },
    openVideoWeb() {
      let videoURL =
        this.compareTwoVideoSrc +
        "?leftVideoUrl=" +
        escape(this.video1) +
        "&rightVideoUrl=" +
        escape(this.video2);

      window.open(videoURL);
    },
    postToFrame: function () {
      window.frames["compareTwoVideo"].postMessage(
        this.second,
        this.compareTwoVideoSrc
      );
    },
    preFrame: function () {
      this.Videoframeindex--;
      if (this.Videoframeindex < 0) {
        this.Videoframeindex = 0;
        alert("no previous frame");
      }
      this.second = this.Videoframeindex / this.fps;
      this.getimage(this.second);
      this.postToFrame();
    },
    postFrame: function () {
      this.Videoframeindex++;
      this.second = this.Videoframeindex / this.fps;
      this.getimage(this.second);
      this.postToFrame();
    },
    //this.getimage((frameindex * this.nsubsample) / this.fps);
    presec: function () {
      this.second--;
      if (this.second < 0) {
        this.second = 0;
        alert("no previous second");
      }
      this.Videoframeindex = this.second * this.fps;
      // this.imgsrcs = [];
      this.getimage(this.second);
      this.postToFrame();
    },
    postsec: function () {
      this.second++;
      this.Videoframeindex = this.second * this.fps;
      // this.imgsrcs = [];
      this.getimage(this.second);
      this.postToFrame();
    },
    onSelectChange(selectedRowKeys) {
      console.log(selectedRowKeys);
      this.selectedRowKeys = selectedRowKeys;
      let objectData = this.tabledata[selectedRowKeys[0]];
      this.currentID = selectedRowKeys[0];
      console.log(objectData);
      this.changeradio(objectData["stringfilenames"], objectData["id"]);
      // this.clickradio(objectData["radio"], objectData["stringfiles"]);
      this.assetradio = objectData["radio"];
    },

    getImgUrl(icon) {
      return require("../../public/img/" + icon);
    },

    previouspoint: function (canvasflag) {
      this.clickcanvas("previouspoint", canvasflag);
    },
    nextpoint: function (canvasflag) {
      this.clickcanvas("nextpoint", canvasflag);
    },
    previous: function (canvasflag) {
      this.clickcanvas("previous", canvasflag);
    },
    next: function (canvasflag) {
      this.clickcanvas("next", canvasflag);
    },
    changefps: function () {
      console.log(this.fps);
    },
    changesubsample: function () {
      console.log(this.nsubsample);
    },
    changeSecond: function () {
      // console.log("second");
      // console.log(this.second);
      this.Videoframeindex = this.second * this.fps;
    },
    changeFrame: function () {
      this.second = this.Videoframeindex / this.fps;
    },
    searchForFrame: function () {
      this.getimage(this.second);
      window.frames["compareTwoVideo"].postMessage(
        this.second,
        this.compareTwoVideoSrc
      );
    },
    closechoosedir: function () {
      this.fileroot = choosefileiframe.clickconfirm();
      this.filerootstate = "Choose";
      this.divfileVisible = false;
    },

    showchoosefile: function () {
      if (this.divfileVisible == false) {
        this.fileroot = "/large";
      }
      this.divfileVisible = true;
    },

    geturl: function (id) {
      var thisurl = config.hostdev + "/view/compare/asset/" + id.toString();

      this.$alert(thisurl, "", {
        //confirmButtonText:'Go',
        cancelButtonText: "Cancel",
      });
    },

    frameimgerror: function () {
      this.$message("can not load frame image");
    },

    loadvideoerror: function () {
      this.$message("can not load video");
    },
    zoominvideo: function () {
      let videoIframe = this.$refs.compareTwoVideo;
      let width = Number(videoIframe.width.split("px")[0]);
      width = width * 1.1;
      let height = width / 1.779;
      if (width <= document.body.clientWidth) {
        videoIframe.width = width + "px";
        videoIframe.height = height + "px";
      }

      console.log(videoIframe.width);
      console.log(videoIframe.height);
    },
    zoomoutvideo: function () {
      let videoIframe = this.$refs.compareTwoVideo;
      let width = Number(videoIframe.width.split("px")[0]);
      width = width * 0.85;
      let height = width / 1.779;
      videoIframe.width = width + "px";
      videoIframe.height = height + "px";
      console.log(videoIframe.width);
      console.log(videoIframe.height);
    },

    clickradio: function (clickedradio, radiofiles) {
      if (clickedradio == this.assetradio) {
        console.log(clickedradio);
        this.assetradio = "";
        this.selectedRowKeys = [];
        this.checkedassetname = "";
      } else {
        this.assetradio = clickedradio;
        this.selectedRowKeys = [clickedradio];
        this.checkedassetname = radiofiles.split(",");
      }
    },

    changeassetcheckbox: function (id) {
      console.log(id);
      if (this.currentID != id) {
        this.checkedassetname[this.currentID] = [];
        this.currentID = id;
        this.assetradio = this.tabledata[id].radio;
        this.selectedRowKeys = [id];
      }
    },

    closechosenfiletag: function (tag) {
      this.checkedremotenames.splice(this.checkedremotenames.indexOf(tag), 1);
    },

    changeradio: function (chosenassetfiles, id) {
      this.checkedassetname = [];
      this.checkedassetname[id] = chosenassetfiles.split(",");
      console.log(chosenassetfiles);
    },

    getfileroot: function () {
      this.$axios.get(config.hostdev + "/v1/compare/fileroot").then(
        (response) => {
          this.fileroot = JSON.parse(response.data)["value"];
        },
        (response) => {
          this.$message("get file root error");
        }
      );
    },

    changefileroot: function () {
      if (this.divfileVisible == false) {
        this.divfileVisible = true;
        this.filerootstate = "Update";
      } else {
        // console.log(choosefileiframe.clickconfirm());
        this.fileroot = choosefileiframe.clickconfirm();
        this.filerootstate = "Choose";
        this.divfileVisible = false;
        this.updatescorefiles = true;
        var params = new URLSearchParams();
        params.append("fileroot", this.fileroot);
        this.$axios.put(config.hostdev + "/v1/compare/fileroot", params).then(
          (response) => {
            if (JSON.parse(response.data)["status"] == "fail") {
              if (
                JSON.parse(response.data)["message"] == "path does not exist"
              ) {
                this.$message("path does not exist");
                this.updatescorefiles = false;
              }
              if (
                JSON.parse(response.data)["message"] == "change file root error"
              ) {
                this.$message("fail to change file root");
                this.updatescorefiles = false;
              }
            } else if (JSON.parse(response.data)["status"] == "success") {
              this.$message({
                showClose: true,
                message: "load succeed",
                type: "success",
              });
              this.checkedremotenames = [];
              this.updatescorefiles = false;
            } else {
              this.$message("load failed");
              this.updatescorefiles = false;
            }
            this.scorefiles();
          },
          (response) => {
            this.updatescorefiles = false;
            this.$message("post failed");
          }
        );
      }
    },

    changesearchcontent: function () {
      this.scorefiles();
      var changecheckbox = setTimeout(() => {
        var chosenfiles = [];
        this.tablescorefiles = [];
        for (var i = 0; i < this.scorefilenames.length; i++) {
          var existflag = this.scorefilenames[i].search(this.searchcontent);
          if (existflag != -1) {
            chosenfiles.push(this.scorefilenames[i]);
          }
        }
        this.scorefilenames = chosenfiles;
        this.tablescorefiles = this.scorefilenames;
      }, 1000);
    },

    getimage: function (frameindex) {
      console.log("get frame image");
      this.imgblobs = [];
      this.imgsrcs = [];
      this.imgnames = [];
      var i = 0;
      var _this = this;

      function req_image_remote(index, file_name) {
        var cur_index = index;
        var img_url =
          config.hostdev + "/v1/compare/image/" + file_name + "&" + frameindex;
        if (img_url in _this.imgloading) return;
        _this.imgloading[img_url] = true;
        _this.$axios.get(img_url, { responseType: "arraybuffer" }).then(
          (response) => {
            delete _this.imgloading[img_url];
            var arrayBufferView = new Uint8Array(response.data);
            _this.imgblobs[cur_index] = new Blob([arrayBufferView], {
              type: "image/jpeg",
            });
            _this.imgsrcs.push(
              window.URL.createObjectURL(_this.imgblobs[cur_index])
            );
            _this.imgnames.push(file_name);
          },
          (response) => {
            delete this.imgloading[img_url];
            _this.$message("get image error");
          }
        );
        // _this.imgsrcs[cur_index] = window.URL.createObjectURL(_this.imgblobs[cur_index]);
      }

      function req_image_asset(index, file_name) {
        var cur_index = index;
        var img_url =
          config.hostdev +
          "/v1/compare/image/" +
          _this.assetradio +
          "&" +
          file_name +
          "&" +
          frameindex;
        if (img_url in _this.imgloading) return;
        _this.imgloading[img_url] = true;
        _this.$axios.get(img_url, { responseType: "arraybuffer" }).then(
          (response) => {
            delete _this.imgloading[img_url];
            var arrayBufferView = new Uint8Array(response.data);
            _this.imgblobs[cur_index] = new Blob([arrayBufferView], {
              type: "image/jpeg",
            });
            _this.imgsrcs.push(
              window.URL.createObjectURL(_this.imgblobs[cur_index])
            );
            _this.imgnames.push(file_name);
          },
          (error) => {
            delete _this.imgloading[img_url];
            _this.$message("get image error");
          }
        );
      }

      // while(i < this.checkednames.length){
      for (var i = 0; i < this.checkednames.length; i++) {
        // var cur_index = i;
        var file_name = this.checkednames[i].substring(
          0,
          this.checkednames[i].lastIndexOf(".")
        );
        if (this.choosefiletab == "byremotedir") {
          var img_name = file_name;
          req_image_remote(i, img_name);
          // this.imgsrcs[i] = config.hostdev + "/image/" + file_name + '&' + frameindex;
        }
        if (this.choosefiletab == "byassetid") {
          var img_name = file_name;
          req_image_asset(i, img_name);
          //etTimeout(function(){},6000);
          // this.imgsrcs[i] = config.hostdev + "/image/" + this.assetradio + '&' + file_name + '&' + frameindex;
        }
        // console.log("imgsrcs");
        // console.log(this.imgsrcs);
      }
    },

    clickselected: function (event) {
      console.log("Click selected");
      if (typeof window.clickedSelectedIndex != "undefined") {
        var clickedIndex = window.clickedSelectedIndex; //this.partchart[0].getElementsAtEvent(event)[0]["_index"];
        var extractnum = this.len / 120;
        extractnum = Math.floor(extractnum);
        var frameindex =
          this.clickedoverall - Math.floor(extractnum / 2) + clickedIndex;
        this.$refs.videoa.currentTime =
          (frameindex * this.nsubsample) / this.fps;
        this.getimage((frameindex * this.nsubsample) / this.fps);
      }
    },

    clickcanvas: function (event, canvasflag) {
      if (typeof window.clickedIndex != "undefined") {
        console.log("click canvas");
        var clickedIndex = window.clickedIndex; //this.charts[canvasflag].getElementsAtEvent(event)[0]["_index"];
        if (event == "previous") {
          clickedIndex = clickedIndex - 1;
          window.clickedIndex = window.clickedIndex - 1;
        }
        if (event == "next") {
          clickedIndex = clickedIndex + 1;
          window.clickedIndex = window.clickedIndex + 1;
        }
        var frameindex = 0;
        var extractnum = this.len / 120;
        extractnum = Math.floor(extractnum);
        this.getimageflag = 0;
        if (this.len < 120) {
          frameindex = clickedIndex;
        } else {
          frameindex = Math.floor(extractnum / 2) + clickedIndex * extractnum;
        }

        if (event == "previouspoint") {
          frameindex = this.clickedoverall - 1;
        }
        if (event == "nextpoint") {
          frameindex = this.clickedoverall + 1;
        }

        this.clickedoverall = frameindex;

        if (this.len > 119) {
          this.getimage((frameindex * this.nsubsample) / this.fps);
          this.$refs.videoa.currentTime =
            (frameindex * this.nsubsample) / this.fps;
        } else {
          if (event == "previouspoint" || event == "nextpoint") {
            this.getimage((frameindex * 1) / this.fps);
            this.$refs.videoa.currentTime = (frameindex * 1) / this.fps;
          } else {
            this.getimage((frameindex * this.nsubsample) / this.fps);
            this.$refs.videoa.currentTime =
              (frameindex * this.nsubsample) / this.fps;
          }
        }

        if (this.len > 119) {
          // vmaf
          if (canvasflag == 0) {
            for (var i = 0; i < this.partchartvmaf.length; i++) {
              this.partchartvmaf[i].destroy();
            }
            var partlinevmaf = this.$refs.partoflinevmaf;
            var ctxpartvmaf = partlinevmaf.getContext("2d");
            var datapartvmaf = {
              labels: [],
              datasets: [],
            };
            var start = 0;
            var end = extractnum + 3;
            if (frameindex > Math.floor(extractnum / 2)) {
              start = frameindex - Math.floor(extractnum / 2) - 3;
              end = frameindex + Math.floor(extractnum / 2) + 3;
            }
            if (frameindex + Math.floor(extractnum / 2) > this.len) {
              start = frameindex - Math.floor(extractnum / 2) - 3;
              end = this.len;
            }

            for (var i = 0; i < this.videoNum; i++) {
              var lineColor = this.linecolors[i];
              var objvmaf = {
                label: this.checkednames[i], // show main info of file name
                backgroundColor: "transparent",
                borderColor: lineColor,
                pointColor: lineColor,
                pointStrokeColor: "#fff",
                data: [],
              };
              for (var j = start; j < end; j++) {
                objvmaf.data.push(this.vmaf[i * this.len + j]);
                if (i == 0) datapartvmaf.labels.push(j);
              }
              datapartvmaf.datasets.push(objvmaf);
            }
            var myLineChartvmaf = new Chart(ctxpartvmaf, {
              type: "line",
              data: datapartvmaf,
              options: {
                events: ["click"],
                animation: {
                  duration: 0, // general animation time
                },
                // hover: {
                //     animationDuration: 0, // duration of animations when hovering an item
                // },
                responsiveAnimationDuration: 0, // animation duration after a resize
                title: {
                  display: true,
                  text: "Selected",
                  position: "top",
                  fontSize: 16,
                },
                onClick: function (e) {
                  var element = this.getElementAtEvent(e);
                  if (element.length != 0)
                    window.clickedSelectedIndex = element[0]["_index"];
                },
                tooltips: {
                  mode: "index",
                },
                legend: {
                  position: "top",
                  labels: {
                    usePointStyle: true,
                  },
                },
                scales: {
                  yAxes: [
                    {
                      ticks: {
                        min: 0,
                        max: 100,
                      },
                    },
                  ],
                },
              },
            });
            this.partchartvmaf.push(myLineChartvmaf);
          }
          if (canvasflag == 1) {
            for (var i = 0; i < this.partchartpsnr.length; i++) {
              this.partchartpsnr[i].destroy();
            }
            var partlinepsnr = this.$refs.partoflinepsnr;
            var ctxpartpsnr = partlinepsnr.getContext("2d");
            var datapartpsnr = {
              labels: [],
              datasets: [],
            };
            var start = 0;
            var end = extractnum + 3;
            if (frameindex > Math.floor(extractnum / 2)) {
              start = frameindex - Math.floor(extractnum / 2) - 3;
              end = frameindex + Math.floor(extractnum / 2) + 3;
            }
            if (frameindex + Math.floor(extractnum / 2) > this.len) {
              start = frameindex - Math.floor(extractnum / 2) - 3;
              end = this.len;
            }
            for (var i = 0; i < this.videoNum; i++) {
              var lineColor = this.linecolors[i];
              var objpsnr = {
                label: this.checkednames[i], // show main info of file name
                backgroundColor: "transparent",
                borderColor: lineColor,
                pointColor: lineColor,
                pointStrokeColor: "#fff",
                data: [],
              };
              for (var j = start; j < end; j++) {
                objpsnr.data.push(this.psnr[i * this.len + j]);
                if (i == 0) datapartpsnr.labels.push(j);
              }
              datapartpsnr.datasets.push(objpsnr);
            }
            var myLineChartpsnr = new Chart(ctxpartpsnr, {
              type: "line",
              data: datapartpsnr,
              options: {
                events: ["click"],
                animation: {
                  duration: 0, // general animation time
                },
                // hover: {
                //     animationDuration: 0, // duration of animations when hovering an item
                // },
                responsiveAnimationDuration: 0, // animation duration after a resize
                title: {
                  display: true,
                  text: "Selected",
                  position: "top",
                  fontSize: 16,
                },
                onClick: function (e) {
                  var element = this.getElementAtEvent(e);
                  if (element.length != 0)
                    window.clickedSelectedIndex = element[0]["_index"];
                },
                tooltips: {
                  mode: "index",
                },
                legend: {
                  position: "top",
                  labels: {
                    usePointStyle: true,
                  },
                },
              },
            });
            this.partchartpsnr.push(myLineChartpsnr);
          }
          if (canvasflag == 2) {
            for (var i = 0; i < this.partchartssim.length; i++) {
              this.partchartssim[i].destroy();
            }
            var partlinessim = this.$refs.partoflinessim;
            var ctxpartssim = partlinessim.getContext("2d");
            var datapartssim = {
              labels: [],
              datasets: [],
            };
            var start = 0;
            var end = extractnum + 3;
            if (frameindex > Math.floor(extractnum / 2)) {
              start = frameindex - Math.floor(extractnum / 2) - 3;
              end = frameindex + Math.floor(extractnum / 2) + 3;
            }
            if (frameindex + Math.floor(extractnum / 2) > this.len) {
              start = frameindex - Math.floor(extractnum / 2) - 3;
              end = this.len;
            }
            for (var i = 0; i < this.videoNum; i++) {
              var lineColor = this.linecolors[i];
              var objssim = {
                label: this.checkednames[i], // show main info of file name
                backgroundColor: "transparent",
                borderColor: lineColor,
                pointColor: lineColor,
                pointStrokeColor: "#fff",
                data: [],
              };
              for (var j = start; j < end; j++) {
                objssim.data.push(this.ssim[i * this.len + j]);
                if (i == 0) datapartssim.labels.push(j);
              }
              datapartssim.datasets.push(objssim);
            }
            var myLineChartssim = new Chart(ctxpartssim, {
              type: "line",
              data: datapartssim,
              options: {
                events: ["click"],
                animation: {
                  duration: 0, // general animation time
                },
                // hover: {
                //     animationDuration: 0, // duration of animations when hovering an item
                // },
                responsiveAnimationDuration: 0, // animation duration after a resize
                title: {
                  display: true,
                  text: "Selected",
                  position: "top",
                  fontSize: 16,
                },
                onClick: function (e) {
                  var element = this.getElementAtEvent(e);
                  if (element.length != 0)
                    window.clickedSelectedIndex = element[0]["_index"];
                },
                tooltips: {
                  mode: "index",
                },
                legend: {
                  position: "top",
                  labels: {
                    usePointStyle: true,
                  },
                },
              },
            });
            this.partchartssim.push(myLineChartssim);
          }
        }
      }
    },

    getvideo: function () {
      for (var i = 0; i < this.checkednames.length && i < 2; i++) {
        if (i == 0) {
          this.videoname = this.checkednames[0].substring(
            0,
            this.checkednames[0].lastIndexOf(".json")
          );
          if (this.choosefiletab == "byremotedir") {
            this.video1 =
              config.hostdev + "/v1/compare/video/" + this.videoname + ".mp4";
          }
          if (this.choosefiletab == "byassetid") {
            this.video1 =
              config.hostdev +
              "/v1/compare/video/" +
              this.assetradio +
              "&" +
              this.videoname +
              ".mp4";
          }
        }
        if (i == 1) {
          this.videoname = this.checkednames[1].substring(
            0,
            this.checkednames[1].lastIndexOf(".json")
          );
          if (this.choosefiletab == "byremotedir") {
            this.video2 =
              config.hostdev + "/v1/compare/video/" + this.videoname + ".mp4";
          }
          if (this.choosefiletab == "byassetid") {
            this.video2 =
              config.hostdev +
              "/v1/compare/video/" +
              this.assetradio +
              "&" +
              this.videoname +
              ".mp4";
          }
        }
      }
      // this.player1 = videojs("videoa");
      // this.player1.src(this.video1);
      // this.player2 = videojs("videob");
      // this.player2.src(this.video2);

      // var _this1 = this;

      // this.player1.on("seeking", function () {
      //   _this1.player2.currentTime(_this1.player1.currentTime());
      //   if (_this1.getimageflag == 1) {
      //     _this1.imgsrcs = [];
      //     _this1.getimage(_this1.player1.currentTime());
      //   }
      //   _this1.getimageflag = 1;
      // });
      // this.player1.on("pause", function () {
      //   _this1.player2.pause();
      // });
      // this.player1.on("play", function () {
      //   _this1.player2.play();
      // });
      let videoURL =
        this.compareTwoVideoSrc +
        "?leftVideoUrl=" +
        escape(this.video1) +
        "&rightVideoUrl=" +
        escape(this.video2);
      this.compareTwoVideoSrc = videoURL;
      this.loadVideo = true;
      this.getimage(0);
    },

    drawline: function () {
      for (var j = 0; j < this.charts.length; j++) {
        if (this.charts[j] != null) {
          this.charts[j].destroy();
        }
      }
      for (var i = 0; i < this.partchartvmaf.length; i++) {
        this.partchartvmaf[i].destroy();
      }
      for (var i = 0; i < this.partchartpsnr.length; i++) {
        this.partchartpsnr[i].destroy();
      }
      for (var i = 0; i < this.partchartssim.length; i++) {
        this.partchartssim[i].destroy();
      }
      this.linecolors = [];
      this.imgsrcs = [];

      var datav = {
        labels: [], // x labels
        datasets: [], // y labels
      };
      var datap = {
        labels: [],
        datasets: [],
      };
      var datas = {
        labels: [],
        datasets: [],
      };
      var datams = {
        labels: [],
        datasets: [],
      };

      // let chartvmaf = this.$refs.vmafline;
      let chartpsnr = this.$refs.psnrline;
      let chartssim = this.$refs.ssimline;
      let chartmsssim = this.$refs.msssimline;
      let legend = this.$refs.legend;
      // var ctxv = chartvmaf.getContext("2d");
      var ctxp = chartpsnr.getContext("2d");
      var ctxs = chartssim.getContext("2d");
      var ctxms = chartmsssim.getContext("2d");

      for (var i = 0; i < this.videoNum; i++) {
        // create line color randomly
        var lineColor =
          "rgb(" +
          parseInt(255 * Math.random()) +
          "," +
          parseInt(255 * Math.random()) +
          "," +
          parseInt(255 * Math.random()) +
          ")";
        this.linecolors.push(lineColor);
        var objv = {
          label: this.checkednames[i],
          backgroundColor: "transparent",
          borderColor: lineColor,
          pointColor: lineColor,
          pointStrokeColor: "#fff",
          data: [],
        };

        var objp = {
          label: this.checkednames[i],
          backgroundColor: "transparent",
          borderColor: lineColor,
          pointColor: lineColor,
          pointStrokeColor: "#fff",
          data: [],
        };

        var objs = {
          label: this.checkednames[i],
          backgroundColor: "transparent",
          borderColor: lineColor,
          pointColor: lineColor,
          pointStrokeColor: "#fff",
          data: [],
        };

        var objms = {
          label: this.checkednames[i],
          backgroundColor: "transparent",
          borderColor: lineColor,
          pointColor: lineColor,
          pointStrokeColor: "#fff",
          data: [],
        };

        if (this.vmaf[i * this.len] != 101) {
          if (this.len < 120) {
            for (var j = 0; j < this.len; j++) {
              objv.data.push(this.vmaf[i * this.len + j]); // push scores to y
              // if (i == 0) datav.labels.push(j);
            }
          } else {
            var extractnum = this.len / 120;
            extractnum = Math.floor(extractnum);

            for (var j = 0; j < 120; j++) {
              var harmonicsum = 0;
              for (
                var k = j * extractnum;
                k < j * extractnum + extractnum;
                k++
              ) {
                harmonicsum =
                  harmonicsum + 1 / (this.vmaf[i * this.len + k] + 1);
              }
              var harmonicmean = extractnum / harmonicsum - 1;
              var val_min = 100;
              for (
                var k = j * extractnum;
                k < j * extractnum + extractnum;
                k++
              ) {
                val_min = Math.min(val_min, this.vmaf[i * this.len + k] + 1);
              }
              //objv.data.push(harmonicmean);
              objv.data.push(val_min);
              if (i == 0) {
                // datav.labels.push(j * extractnum + Math.floor(extractnum / 2));
              }
            }

            if (extractnum * 120 < this.len) {
              var harmonicsum = 0;
              for (var k = 120 * extractnum; k < this.len; k++) {
                harmonicsum =
                  harmonicsum + 1 / (this.vmaf[i * this.len + k] + 1);
              }
              var harmonicmean =
                (this.len - 120 * extractnum) / harmonicsum - 1;
              objv.data.push(harmonicmean);
              if (i == 0) {
                // datav.labels.push(
                //   120 * extractnum +
                //     Math.floor((this.len - 120 * extractnum) / 2)
                // );
                // for(var k=0;k<datav.labels.length;k++){
                //   objv.data.push(this.vmaf[i*this.len+datav.labels[k]]);
                // }
              }
            }
          }
        } else {
          for (var j = 0; j < this.len; j++) {
            // datav.labels.push(j);
          }
        }
        // datav.datasets.push(objv);

        if (this.psnr[i * this.len] != 101) {
          if (this.len < 120) {
            for (var j = 0; j < this.len; j++) {
              objp.data.push(this.psnr[i * this.len + j]); // push scores to y
              if (i == 0) datap.labels.push(j);
            }
          } else {
            var extractnum = this.len / 120;
            extractnum = Math.floor(extractnum);
            if (i == 0) {
              for (var j = 0; j < 120; j++) {
                var harmonicsum = 0;
                for (
                  var k = j * extractnum;
                  k < j * extractnum + extractnum;
                  k++
                ) {
                  harmonicsum = harmonicsum + 1 / (this.psnr[k] + 1);
                }
                var harmonicmean = extractnum / harmonicsum - 1;
                objp.data.push(harmonicmean);
                datap.labels.push(j * extractnum + Math.floor(extractnum / 2));
              }
              if (extractnum * 120 < this.len) {
                // var arraymin=this.psnr[120*extractnum];
                // var minindex=120*extractnum;
                // for(var k=120*extractnum;k<this.len;k++){
                //   if(this.psnr[k]<arraymin){
                //     arraymin=this.psnr[k];
                //     minindex=k;
                //   }
                // }
                // objp.data.push(arraymin);  // push scores to y
                // if(i==0) datap.labels.push(minindex);
                var harmonicsum = 0;
                for (var k = 120 * extractnum; k < this.len; k++) {
                  harmonicsum = harmonicsum + 1 / (this.psnr[k] + 1);
                }
                var harmonicmean =
                  (this.len - 120 * extractnum) / harmonicsum - 1;
                objp.data.push(harmonicmean);
                if (i == 0)
                  datap.labels.push(
                    120 * extractnum +
                      Math.floor((this.len - 120 * extractnum) / 2)
                  );
              }
            } else {
              for (var k = 0; k < datap.labels.length; k++) {
                objp.data.push(this.psnr[i * this.len + datap.labels[k]]);
              }
            }
          }
        } else {
          if (i == 0) {
            for (var j = 0; j < this.len; j++) {
              datap.labels.push(j);
            }
          }
        }
        datap.datasets.push(objp);

        if (this.ssim[i * this.len] != 101) {
          if (this.len < 120) {
            for (var j = 0; j < this.len; j++) {
              objs.data.push(this.ssim[i * this.len + j]); // push scores to y
              if (i == 0) datas.labels.push(j);
            }
          } else {
            var extractnum = this.len / 120;
            extractnum = Math.floor(extractnum);
            if (i == 0) {
              for (var j = 0; j < 120; j++) {
                var harmonicsum = 0;
                for (
                  var k = j * extractnum;
                  k < j * extractnum + extractnum;
                  k++
                ) {
                  harmonicsum = harmonicsum + 1 / (this.ssim[k] + 1);
                }
                var harmonicmean = extractnum / harmonicsum - 1;
                objs.data.push(harmonicmean);
                datas.labels.push(j * extractnum + Math.floor(extractnum / 2));
              }
              if (extractnum * 120 < this.len) {
                var harmonicsum = 0;
                for (var k = 120 * extractnum; k < this.len; k++) {
                  harmonicsum = harmonicsum + 1 / (this.ssim[k] + 1);
                }
                var harmonicmean =
                  (this.len - 120 * extractnum) / harmonicsum - 1;
                objs.data.push(harmonicmean);
                if (i == 0)
                  datas.labels.push(
                    120 * extractnum +
                      Math.floor((this.len - 120 * extractnum) / 2)
                  );
              }
            } else {
              for (var k = 0; k < datas.labels.length; k++) {
                objs.data.push(this.ssim[i * this.len + datas.labels[k]]);
              }
            }
          }
        } else {
          if (i == 0) {
            for (var j = 0; j < this.len; j++) {
              datas.labels.push(j);
            }
          }
        }
        datas.datasets.push(objs);

        if (this.ms_ssim[i * this.len] != 101) {
          if (this.len < 120) {
            for (var j = 0; j < this.len; j++) {
              objms.data.push(this.ms_ssim[i * this.len + j]); // push scores to y
              if (i == 0) datams.labels.push(j);
            }
          } else {
            var extractnum = this.len / 120;
            extractnum = Math.floor(extractnum);
            if (i == 0) {
              for (var j = 0; j < 120; j++) {
                var harmonicsum = 0;
                for (
                  var k = j * extractnum;
                  k < j * extractnum + extractnum;
                  k++
                ) {
                  harmonicsum = harmonicsum + 1 / (this.ms_ssim[k] + 1);
                }
                var harmonicmean = extractnum / harmonicsum - 1;
                objms.data.push(harmonicmean);
                datams.labels.push(j * extractnum + Math.floor(extractnum / 2));
              }
              if (extractnum * 120 < this.len) {
                var harmonicsum = 0;
                for (var k = 120 * extractnum; k < this.len; k++) {
                  harmonicsum = harmonicsum + 1 / (this.ms_ssim[k] + 1);
                }
                var harmonicmean =
                  (this.len - 120 * extractnum) / harmonicsum - 1;
                objms.data.push(harmonicmean);
                if ((i = 0))
                  datams.labels.push(
                    120 * extractnum +
                      Math.floor((this.len - 120 * extractnum) / 2)
                  );
              }
            } else {
              for (var k = 0; k < datams.labels.length; k++) {
                objms.data.push(this.ms_ssim[i * this.len + datams.labels[k]]);
              }
            }
          }
        } else {
          if (i == 0) {
            for (var j = 0; j < this.len; j++) {
              datams.labels.push(j);
            }
          }
        }
        datams.datasets.push(objms);
      }
      //vmaf
      // if (Math.min.apply(Math, this.vmaf) != 101) {
      //   var myLineChart = new Chart(ctxv, {
      //     type: "line",
      //     data: datav,
      //     options: {
      //       title: {
      //         display: true,
      //         text: "Overall",
      //         position: "top",
      //         fontSize: 18,
      //       },
      //       onClick: function (e) {
      //         var element = this.getElementAtEvent(e);
      //         if (element.length != 0)
      //           window.clickedIndex = element[0]["_index"];
      //       },
      //       tooltips: {
      //         mode: "index",
      //       },
      //       legend: {
      //         position: "top",
      //         labels: {
      //           usePointStyle: true,
      //         },
      //         onClick: function (e, legendItem) {
      //           var index = legendItem.datasetIndex;
      //           var ci = this.chart;
      //           var meta = ci.getDatasetMeta(index);
      //           // See controller.isDatasetVisible comment
      //           meta.hidden =
      //             meta.hidden === null ? !ci.data.datasets[index].hidden : null;
      //           // We hid a dataset ... rerender the chart
      //           ci.update();
      //         },
      //       },
      //       scales: {
      //         yAxes: [
      //           {
      //             ticks: {
      //               min: 0,
      //               max: 105,
      //             },
      //           },
      //         ],
      //       },
      //     },
      //   });
      //   this.charts.push(myLineChart);
      // } else {
      //   chartvmaf.style.width = "300px";
      //   ctxv.font = "20px Georgia";
      //   ctxv.fillText("There are no VMAF data", 30, 70);
      // }
      //psnr
      if (Math.min.apply(Math, this.psnr) != 101) {
        var myLineChart = new Chart(ctxp, {
          type: "line",
          data: datap,
          options: {
            title: {
              display: true,
              text: "psnr",
              position: "top",
              fontSize: 18,
            },
            onClick: function (e) {
              var element = this.getElementAtEvent(e);
              if (element.length != 0)
                window.clickedIndex = element[0]["_index"];
            },
            tooltips: {
              mode: "index",
            },
            legend: {
              position: "top",
              labels: {
                usePointStyle: true,
              },
              onClick: function (e, legendItem) {
                var index = legendItem.datasetIndex;
                var ci = this.chart;
                var meta = ci.getDatasetMeta(index);
                // See controller.isDatasetVisible comment
                meta.hidden =
                  meta.hidden === null ? !ci.data.datasets[index].hidden : null;
                // We hid a dataset ... rerender the chart
                ci.update();
              },
            },
            scales: {
              yAxes: [
                {
                  ticks: {
                    min: 18,
                    max: 49,
                  },
                },
              ],
            },
          },
        });
        this.charts.push(myLineChart);
      } else {
        chartpsnr.style.width = "300px";
        ctxp.font = "20px Georgia";
        ctxp.fillText("There are no PSNR data", 30, 70);
      }
      //ssim
      if (Math.min.apply(Math, this.ssim) != 101) {
        var myLineChart = new Chart(ctxs, {
          type: "line",
          data: datas,
          options: {
            title: {
              display: true,
              text: "ssim",
              position: "top",
              fontSize: 18,
            },
            onClick: function (e) {
              var element = this.getElementAtEvent(e);
              if (element.length != 0)
                window.clickedIndex = element[0]["_index"];
            },
            tooltips: {
              mode: "index",
            },
            legend: {
              position: "top",
              labels: {
                usePointStyle: true,
              },
              onClick: function (e, legendItem) {
                var index = legendItem.datasetIndex;
                var ci = this.chart;
                var meta = ci.getDatasetMeta(index);
                // See controller.isDatasetVisible comment
                meta.hidden =
                  meta.hidden === null ? !ci.data.datasets[index].hidden : null;
                // We hid a dataset ... rerender the chart
                ci.update();
              },
            },
          },
        });
        this.charts.push(myLineChart);
      } else {
        chartssim.style.width = "300px";
        ctxs.font = "20px Georgia";
        ctxs.fillText("There are no SSIM data", 30, 70);
      }
      //ms_ssim
      if (Math.min.apply(Math, this.ms_ssim) != 101) {
        var myLineChart = new Chart(ctxms, {
          type: "line",
          data: datams,
          options: {
            title: {
              display: true,
              text: "ms_ssim",
              position: "top",
              fontSize: 18,
            },
            onClick: function (e) {
              var element = this.getElementAtEvent(e);
              if (element.length != 0)
                window.clickedIndex = element[0]["_index"];
            },
            tooltips: {
              mode: "index",
            },
            legend: {
              position: "top",
              labels: {
                usePointStyle: true,
              },
              onClick: function (e, legendItem) {
                var index = legendItem.datasetIndex;
                var ci = this.chart;
                var meta = ci.getDatasetMeta(index);
                // See controller.isDatasetVisible comment
                meta.hidden =
                  meta.hidden === null ? !ci.data.datasets[index].hidden : null;
                // We hid a dataset ... rerender the chart
                ci.update();
              },
            },
          },
        });
        this.charts.push(myLineChart);
      } else {
        chartmsssim.style.width = "300px";
        ctxms.font = "20px Georgia";
        ctxms.fillText("There are no MS_SSIM data", 30, 70);
      }
    },

    scorefiles() {
      console.log("score file list.");
      this.tablescorefiles = [];
      this.loadscorefiles = true;
      this.$axios.get(config.hostdev + "/v1/compare/scorefiles").then(
        (response) => {
          this.jsonscores = JSON.parse(response.data)["value"];
          console.log("get scorefiles");
          if (!this.jsonscores) {
            this.loadscorefiles = false;
            return;
          }
          // alert(this.jsonscores.length);
          this.scorefilenames = this.jsonscores;
          this.scorefilenames.sort();
          this.tablescorefiles = this.scorefilenames;
          this.loadscorefiles = false;
          setTimeout(() => {
            this.updatescorefiles = false;
          }, 1000);
        },
        (response) => {
          this.$message("load file error");
          this.loadscorefiles = false;
        }
      );
    },

    getassetfiles: function () {
      console.log("get asset files.");
      this.assetfilelist = [];
      this.assetnamelist = [];
      this.$axios.get(config.hostdev + "/v1/compare/assetfiles").then(
        (response) => {
          if (response.data["status"] == "fail") {
            this.$message("fail to get assets");
          } else {
            var responselist = JSON.parse(response.data)["value"];
            console.log(responselist);
            if (typeof responselist != "undefined") {
              for (var i = 0; i < responselist.length; i++) {
                this.assetnamelist.push(responselist[i]["assetname"]); //["asset_a"]
                var responsefile = responselist[i]["assetfiles"].split(","); //["a.json","b.json"]
                var assetfilelabel = [];
                this.assetfilelist.push([responsefile]); //[[["a.json","b.json"]]]
                for (var j = 0; j < responsefile.length; j++) {
                  assetfilelabel.push(
                    responsefile[j] +
                      "&" +
                      responselist[i]["assetname"].toString()
                  );
                }

                this.tabledata.push({
                  id: i,
                  filelabel: assetfilelabel, //["a.json&asset_a","b.json&asset_a"]
                  files: this.assetfilelist[i], //["a.json","b.json"]
                  radio: this.assetnamelist[i], //"asset_a"
                  stringfiles: assetfilelabel.toString(), //"a.json&asset_a,b.json&asset_a"
                  stringfilenames: this.assetfilelist[i].toString(), //"a.json,b.json"
                });
              }
            }
          }
        },
        (response) => {
          this.$message("get asset file error");
        }
      );
    },
    handelVideo: function (msg) {
      console.log("got message");
      this.second = msg.data;
      this.Videoframeindex = this.second * this.fps;
      this.getimage(this.second);
      // console.log(msg.data);
    },
    onSubmit() {
      // this.clearcanvas();
      this.video1 = "";
      this.video2 = "";
      // console.log("submit!");
      var params = new URLSearchParams();
      if (this.choosefiletab == "byremotedir") {
        if (this.checkedremotenames.length == 0) {
          this.$message("no file selected");
          return;
        }
        this.checkednames = this.checkedremotenames;
        params.append("type", "byremotedir");
        params.append("checkednames", this.checkednames);
      }
      if (this.choosefiletab == "byassetid") {
        if (this.checkedassetname[this.currentID].length == 0) {
          this.$message("no file selected");
          return;
        }
        this.checkednames = [];
        // for (var i = 0; i < this.checkedassetname[this.currentID].length; i++) {
        //   var cur_checked_list =
        //     this.checkedassetname[this.currentID][i].split("&");
        //   this.checkednames.push(cur_checked_list[0]);
        // }
        // console.log(this.checkednames);
        this.checkednames = this.checkedassetname[this.currentID];
        params.append("type", "byassetid");
        params.append("name", this.assetradio);
        params.append("checkednames", this.checkednames);
      }
      this.loadcanvas = true;
      this.$axios.post(config.hostdev + "/v1/compare/scorefiles", params).then(
        (response) => {
          console.log(response);
          if (JSON.parse(response.data)["status"] == "fail") {
            this.$message(JSON.parse(response.data)["message"]);
          } else if (
            JSON.parse(response.data)
              ["message"].toLowerCase()
              .startsWith("error:")
          ) {
            this.$message(JSON.parse(response.data)["message"]);
          } else {
            this.scores = JSON.parse(response.data)["value"];
            this.scores = JSON.parse(this.scores);
            // this.checked_names = new Array();
            // for (var i = 0; i < this.checkednames.length; i++) {
            //   this.checked_names.push(this.scores[i]);
            // }
            console.log(this.scores);
            this.vmaf = this.scores["vmaf"]; //[0];
            this.psnr = this.scores["psnr"]; //[1];
            this.ssim = this.scores["ssim"]; //[2];
            this.ms_ssim = this.scores["ms_ssim"]; //[3];
            this.v_meanlist = this.scores["v_mean"]; //[4];
            this.h_meanlist = this.scores["h_mean"]; //[5];
            this.videoNum = this.v_meanlist.length;
            this.len = this.vmaf.length / this.videoNum;
            this.vmafChart.setOption(this.getChartOption('vmaf curve', { data: this.vmaf, number: this.videoNum, len: this.len }))
            console.log("Submit succes! Video number:" + this.videoNum +", len:"+this.len);
            this.drawline();
            this.getvideo();
          }
          this.loadcanvas = false;
          this.selectnumber = true;
        },
        (response) => {
          this.$message("submit error");
          this.loadcanvas = false;
        }
      );
      this.selectedbutton = true;
      // this.getimage(0);
      // console.log("after getting image");
      // console.log(this.imgsrcs);
    },
  },
};
</script>

<style>
  .ant-checkbox-group-item {
    width: 45%;
  }
  .by_assets_name_checkbox .ant-checkbox-group-item {
    padding-left: 0;
    padding-right: 0;
    width: 45%;
    border-bottom: none;
  }
  .comparePic_btns {
    margin-top: 1%;
    display: flex;
    justify-content: center;
  }
  .comparePic_btns > button {
    margin-right: 2%;
    align-items: center;
  }
  .myviewer {
    display: flex;
    justify-content: center;
  }
  .tabs_VPSM {
    background: #f5f5f5;
    overflow: hidden;
    padding: 24px;
  }
  .tabs_VPSM > .ant-tabs-card > .ant-tabs-content {
    margin-top: -16px;
  }

  .tabs_VPSM > .ant-tabs-card > .ant-tabs-content > .ant-tabs-tabpane {
    background: #fff;
    padding: 16px;
  }

  .tabs_VPSM > .ant-tabs-card > .ant-tabs-bar {
    border-color: #fff;
  }

  .tabs_VPSM > .ant-tabs-card > .ant-tabs-bar .ant-tabs-tab {
    border-color: transparent;
    background: transparent;
  }

  .tabs_VPSM > .ant-tabs-card > .ant-tabs-bar .ant-tabs-tab-active {
    border-color: #fff;
    background: #fff;
  }
</style>
