<template>
  <div class="content">
    <!--5 Video Statistics -->
    <div>
      <a-tabs
        v-model="datatab"
        default-active-key="userTag"
      >
        <!-- user tag -->
        <a-tab-pane
          key="userTag"
          tab="User Tag"
        >
          <div class="statistic_each_line">
            <span class="span_text">show:</span>
            <a-select
              v-model="selectedshow"
              mode="multiple"
              size="large"
              style="width: 50%"
              placeholder="choose show name"
            >
              <a-select-option
                v-for="item in shows"
                :key="item"
                :label="item"
                :value="item"
              >
                {{item}}
              </a-select-option>
            </a-select>

          </div>
          <div class="statistic_each_line">
            <span class="span_text">genre:</span>
            <a-select
              v-model="selectedgenre"
              mode="multiple"
              size="large"
              style="width: 50%"
              placeholder="choose genre name"
            >
              <a-select-option
                v-for="item in genres"
                :key="item"
                :label="item"
                :value="item"
              >
                {{item}}
              </a-select-option>
            </a-select>
          </div>

          <div class="statistic_each_line">
            <span class="span_text">channel:</span>
            <a-select
              v-model="selectedchannel"
              mode="multiple"
              size="large"
              style="width: 50%"
              placeholder="choose channel name"
            >
              <a-select-option
                v-for="item in channels"
                :key="item"
                :label="item"
                :value="item"
              >
                {{item}}
              </a-select-option>
            </a-select>
          </div>

          <div class="statistic_each_line">
            <span class="span_text">video type:</span>
            <a-select
              v-model="selectedtype"
              mode="multiple"
              size="large"
              style="width: 50%"
              placeholder="choose video type"
            >
              <a-select-option
                v-for="item in types"
                :key="item"
                :label="item"
                :value="item"
              >
                {{item}}
              </a-select-option>
            </a-select>
          </div>
          <div class="statistic_each_line">
            <span class="span_text">video height:</span>
            <a-select
              v-model="selectedheight"
              mode="multiple"
              size="large"
              style="width: 50%"
              placeholder="choose video height"
            >
              <a-select-option
                v-for="item in heights"
                :key="item"
                :label="item"
                :value="item"
              >
                {{item}}
              </a-select-option>
            </a-select>
            <a-button
              size="large"
              style="display:flex;align-items:center;margin:0 40px;"
              v-on:click="searchvideodata"
            >
              <a-icon type="search" />Search
            </a-button>

          </div>

          <div style="margin:40px 0;border-bottom: 1px solid #ddd;">

          </div>

          <a-table
            :dataSource="usertagdata"
            rowKey='name'
            :rowSelection="{selectedRowKeys: checkedtag, onChange:onSelectChange,type:'checkbox'}"
          >
            <a-table-column
              fixed="left"
              dataIndex="name"
              title="name"
            >
            </a-table-column>
            <a-table-column
              dataIndex="show"
              title="show type"
            ></a-table-column>
            <a-table-column
              dataIndex="genre"
              title="genre type"
            ></a-table-column>
            <a-table-column
              dataIndex="channel"
              title="channel type"
            ></a-table-column>
            <a-table-column
              dataIndex="type"
              title="video type"
            ></a-table-column>
            <a-table-column
              dataIndex="height"
              title="height"
            ></a-table-column>
            <a-table-column
              label="action"
              title="action"
              fixed="right"
            >
              <template slot-scope="scope">
                <a-button
                  @click="deletetag(scope.id)"
                  size="small"
                >
                  <a-icon
                    type="delete"
                    style="vertical-align: initial;"
                  />delete
                </a-button>
              </template>
            </a-table-column>
          </a-table>
          <div class="center_middle">
            <a-button
              v-on:click="Visualizedata"
              v-show="usertagdata.length > 0"
              type="primary"
              size="large"
              style="display:flex;align-items:center;"
            >
              <a-icon type="area-chart" />Visualize
            </a-button>
          </div>

        </a-tab-pane>
        <!-- end of user tag -->

        <!-- visualization -->
        <a-tab-pane
          key="visualize"
          tab="Visualization"
          force-render
        >
          <div
            class="center_middle"
            style="flex-wrap:wrap;"
          >
            <div
              v-show="drawvis"
              class="visualize_block"
            >
              <p
                style="
                font-size: 20px;
                font-family: 'Helvetica Neue';
                font-weight: bold;
              "
                align="center"
              >
                vmaf score
              </p>
              <div
                id="vmafechart"
                class="visualize_pic"
              ></div>
            </div>
            <div
              v-show="drawvis"
              class="visualize_block"
            >
              <p
                style="
                font-size: 20px;
                font-family: 'Helvetica Neue';
                font-weight: bold;
              "
                align="center"
              >
                ssim score
              </p>
              <div
                id="ssimechart"
                class="visualize_pic"
              ></div>
            </div>
            <div
              v-show="drawvis"
              class="visualize_table"
            >
              <p
                style="
                font-size: 20px;
                font-family: 'Helvetica Neue';
                font-weight: bold;
              "
                align="center"
              >
                peak bitrate
              </p>
              <a-table :dataSource="peakdata">
                <a-table-column
                  title="Tag Name"
                  dataIndex="tagname"
                ></a-table-column>
                <a-table-column
                  title="Mean"
                  dataIndex="mean"
                ></a-table-column>
                <a-table-column
                  title="Min"
                  dataIndex="min"
                ></a-table-column>
                <a-table-column
                  title="Max"
                  dataIndex="max"
                ></a-table-column>
              </a-table>
            </div>
            <div
              v-show="drawvis"
              class="visualize_table"
            >
              <p
                style="
                font-size: 20px;
                font-family: 'Helvetica Neue';
                font-weight: bold;
              "
                align="center"
              >
                average bitrate
              </p>
              <a-table :dataSource="avedata">
                <a-table-column
                  title="Tag Name"
                  dataIndex="tagname"
                ></a-table-column>
                <a-table-column
                  title="Mean"
                  dataIndex="mean"
                ></a-table-column>
                <a-table-column
                  title="Min"
                  dataIndex="min"
                ></a-table-column>
                <a-table-column
                  title="Max"
                  dataIndex="max"
                ></a-table-column>
              </a-table>
            </div>
            <div
              v-show="drawvis"
              class="visualize_block"
            >
              <p
                style="
                font-size: 20px;
                font-family: 'Helvetica Neue';
                font-weight: bold;
              "
                align="center"
              >
                video number
              </p>
              <div
                id="numberechart"
                class="visualize_pic"
              ></div>
            </div>
          </div>
        </a-tab-pane>
        <!-- end of visualization -->

        <!-- statistics -->
        <a-tab-pane
          key="statistics"
          tab="Statistics"
        >
          <div class="right_btn">
            <a-button
              type="primary"
              @click="refreshstatistic()"
              style="display:flex;align-items:center;margin: 10px;"
            >
              <a-icon type="reload" />Refresh
            </a-button>
          </div>
          <a-table :dataSource="statisticdata">
            <a-table-column
              dataIndex="aspect"
              title="aspect"
            ></a-table-column>
            <a-table-column
              dataIndex="names"
              title="names"
            ></a-table-column>
            <a-table-column
              dataIndex="count"
              title="count"
            ></a-table-column>
          </a-table>
        </a-tab-pane>
        <!-- end of statistics -->
      </a-tabs>
    </div>

    <!-- end of5 Video Statistics -->

    <!-- 5 User Tag点了"Search" -->
    <a-modal
      title="Video Info"
      :visible.sync="VideoInfoVisible"
      footer=''
      :closable="false"
      width="60%"
    >
      <span class="video_info_span">show:</span><span>{{ showtype }}</span><br />
      <span class="video_info_span">genre:</span><span>{{ genretype }}</span><br />
      <span class="video_info_span">channel:</span><span>{{ channeltype }}</span><br />
      <span class="video_info_span">video type:</span><span>{{ videotype }}</span><br />
      <span class="video_info_span">video height:</span><span>{{ videoheight }}</span><br />
      <span class="video_info_span">mean vmaf score:</span><span>{{ meanvmaf }}</span><br />
      <span class="video_info_span">min vmaf score:</span><span>{{ minvmaf }}</span><br />
      <span class="video_info_span">max vmaf score:</span><span>{{ maxvmaf }}</span><br />
      <span class="video_info_span">mean ssim score</span><span>{{ meanssim }}</span><br />
      <span class="video_info_span">min ssim score:</span><span>{{ minssim }}</span><br />
      <span class="video_info_span">max ssim score:</span><span>{{ maxssim }}</span><br />
      <span class="video_info_span">mean peak bitrate:</span><span>{{ meanpeak }}</span><br />
      <span class="video_info_span">min peak bitrate:</span><span>{{ minpeak }}</span><br />
      <span class="video_info_span">max peak bitrate:</span><span>{{ maxpeak }}</span><br />
      <span class="video_info_span">mean average bitrate:</span><span>{{ meanave }}</span><br />
      <span class="video_info_span">min average bitrate:</span><span>{{ minave }}</span><br />
      <span class="video_info_span">max average bitrate:</span><span>{{ maxave }}</span><br />
      <span class="video_info_span">video number:</span><span>{{ videonum }}</span><br />
      <div align="center">
        <!-- <p>Do you want to save it as new tag?</p> -->
        <a-button @click="savetag">Save as tag</a-button>
        <a-button
          @click="VideoInfoVisible = false"
          style="margin-left:20px;"
        >Close</a-button>
      </div>
    </a-modal>
    <!-- end of 5 User Tag点了"Search" -->
  </div>
</template>
<script>
import config from "../config";
export default {
  name: "VideoStatistic",
  data() {
    return {
      selectedRowKeys: [],
      drawvis: true,
      peakdata: [],
      avedata: [],
      checkedtag: [],
      statisticdata: [],
      usertagdata: [],
      showtype: "",
      genretype: "",
      channeltype: "",
      videotype: "",
      videoheight: "",
      videonum: "",
      meanvmaf: "",
      minvmaf: "",
      maxvmaf: "",
      minssim: "",
      maxssim: "",
      meanssim: "",
      meanpeak: "",
      minpeak: "",
      maxpeak: "",
      meanave: "",
      minave: "",
      maxave: "",
      VideoInfoVisible: false,
      selectedgenre: [],
      genres: [],
      selectedchannel: [],
      channels: [],
      selectedtype: [],
      types: [],
      selectedheight: [],
      heights: [],
      selectedshow: [],
      shows: [],
      datatab: "userTag",
      videoNum: [],
    };
  },

  mounted: function () {
    let parentDomain = window.location.hostname;
    document.domain = parentDomain;
    this.loadtags();
    this.gettagstatistic();

    window.vue = this;
  },
  methods: {
    onSelectChange(selectedRowKeys) {
      console.log(selectedRowKeys);
      this.checkedtag = selectedRowKeys;
    },

    Visualizedata: function () {
      // var usertags=this.checkedtag.split(',');
      var params = new URLSearchParams();
      params.append("usertags", this.checkedtag);
      this.$axios.post(config.hostdev + "/v1/statistic/visualize", params).then(
        (response) => {
          var responsemsg = JSON.parse(response.data)["value"].split("&");
          var echartx = responsemsg[0].split("+");
          var echartmeanvmaf = responsemsg[1].split("+");
          var echartminvmaf = responsemsg[2].split("+");
          var echartmaxvmaf = responsemsg[3].split("+");
          var echartmeanssim = responsemsg[4].split("+");
          var echartminssim = responsemsg[5].split("+");
          var echartmaxssim = responsemsg[6].split("+");
          var tablepeak = responsemsg[7].split("+");
          var tableminpeak = responsemsg[8].split("+");
          var tablemaxpeak = responsemsg[9].split("+");
          var tableave = responsemsg[10].split("+");
          var tableminave = responsemsg[11].split("+");
          var tablemaxave = responsemsg[12].split("+");
          var pienum = responsemsg[13].split("+");
          var vmafechart = this.$echarts.init(
            document.getElementById("vmafechart")
          );
          var vmafoption = {
            // title:{
            //     text:'vmaf score',
            //     x:'center'
            // },
            tooltip: {
              trigger: "axis",
              axisPointer: {
                type: "shadow",
              },
            },
            legend: {
              data: ["maxvmaf", "meanvmaf"],
              // x:'left'
            },
            toolbox: {
              show: false,
            },
            calculate: true,
            xAxis: [
              {
                type: "category",
                data: echartx,
              },
            ],
            yAxis: [
              {
                type: "value",
              },
            ],
            series: [
              {
                name: "minvmaf",
                type: "bar",
                itemStyle: {
                  normal: {
                    color: "rgba(0,0,0,0)",
                  },
                },
                stack: "vmaf",
                data: echartminvmaf,
              },
              {
                name: "maxvmaf",
                type: "bar",
                stack: "vmaf",
                data: echartmaxvmaf,
              },
              {
                name: "meanvmaf",
                type: "line",
                // markPoint:{
                //     data:[
                //         {type:'max',name:'max'},
                //         {type:'min',name:'min'}
                //     ]
                // },
                // stack:'vmaf',
                data: echartmeanvmaf,
              },
            ],
          };
          vmafechart.setOption(vmafoption);
          var ssimechart = this.$echarts.init(
            document.getElementById("ssimechart")
          );
          var ssimoption = {
            // title:{
            //     text:'ssim score',
            //     x:'center'
            // },
            tooltip: {
              trigger: "axis",
              axisPointer: {
                type: "shadow",
              },
            },
            legend: {
              data: ["maxssim", "meanssim"],
              // x:'left'
            },
            toolbox: {
              show: false,
            },
            calculate: true,
            xAxis: [
              {
                type: "category",
                data: echartx,
              },
            ],
            yAxis: [
              {
                type: "value",
              },
            ],
            series: [
              {
                name: "minssim",
                type: "bar",
                itemStyle: {
                  normal: {
                    color: "rgba(0,0,0,0)",
                  },
                },
                stack: "ssim",
                data: echartminssim,
              },
              {
                name: "maxssim",
                type: "bar",
                stack: "ssim",
                data: echartmaxssim,
              },
              {
                name: "meanssim",
                type: "line",
                // markPoint:{
                //     data:[
                //         {type:'max',name:'max'},
                //         {type:'min',name:'min'}
                //     ]
                // },
                // stack:'vmaf',
                data: echartmeanssim,
              },
            ],
          };
          ssimechart.setOption(ssimoption);
          this.peakdata = [];
          for (var i = 0; i < echartx.length; i++) {
            this.peakdata.push({
              tagname: echartx[i],
              mean: tablepeak[i],
              min: tableminpeak[i],
              max: tablemaxpeak[i],
            });
          }
          this.avedata = [];
          for (var i = 0; i < echartx.length; i++) {
            this.avedata.push({
              tagname: echartx[i],
              mean: tableave[i],
              min: tableminave[i],
              max: tablemaxave[i],
            });
          }
          var numberechart = this.$echarts.init(
            document.getElementById("numberechart")
          );
          var piedata = [];
          for (var i = 0; i < echartx.length; i++) {
            piedata.push({ value: pienum[i], name: echartx[i] });
          }
          var pieoption = {
            // title:{
            //     text:'video number',
            //     x:'center'
            // },
            tooltip: {
              trigger: "item",
            },
            legend: {
              data: echartx,
              // x:'left'
            },
            toolbox: {
              show: false,
            },
            calculable: true,
            series: [
              {
                name: "video number",
                type: "pie",
                radius: "55%",
                center: ["50%", "60%"],
                data: piedata,
              },
            ],
          };
          numberechart.setOption(pieoption);
          this.drawvis = true;
          this.datatab = "visualize";
        },
        (response) => {
          this.$message("fail to visualize data");
        }
      );
    },

    refreshstatistic: function () {
      var aspects = ["show", "genre", "channel", "video type"];
      this.$axios.get(config.hostdev + "/v1/statistic/count").then(
        (response) => {
          var responsedata = JSON.parse(response.data)["value"].split("&");
          responsedata[0] = responsedata[0].split("+");
          responsedata[1] = responsedata[1].split("+");
          this.statisticdata = [];
          for (var i = 0; i < responsedata[0].length; i++) {
            this.statisticdata.push({
              aspect: aspects[i],
              names: responsedata[0][i],
              count: responsedata[1][i],
            });
          }
        },
        (response) => {
          this.$message("fail to refresh tag statistic");
        }
      );
    },

    gettagstatistic: function () {
      // var aspects=['show','genre','channel','video type']
      this.$axios.get(config.hostdev + "/v1/statistic/count").then(
        (response) => {
          var responsedata = JSON.parse(response.data)["value"];
          // responsedata[0]=responsedata[0].split('+');
          // responsedata[1]=responsedata[1].split('+');
          this.statisticdata = [];
          if (typeof responsedata != "undefined") {
            for (var i = 0; i < responsedata.length; i++) {
              this.statisticdata.push({
                aspect: responsedata[i]["aspect"],
                names: responsedata[i]["names"],
                count: responsedata[i]["count"],
              });
              if (responsedata[i]["aspect"] == "show") {
                this.shows = responsedata[i]["names"].split(",");
              }
              if (responsedata[i]["aspect"] == "genre") {
                this.genres = responsedata[i]["names"].split(",");
              }
              if (responsedata[i]["aspect"] == "channel") {
                this.channels = responsedata[i]["names"].split(",");
              }
              if (responsedata[i]["aspect"] == "type") {
                this.types = responsedata[i]["names"].split(",");
              }
            }
          }
          // this.shows=responsedata[0][0].split(',');
        },
        (response) => {
          this.$message("fail to load tag statistic");
        }
      );
    },

    deletetag: function (tagid) {
      this.$confirm("Are you sure to delete this tag?", "info", {
        confirmButtonText: "Yes",
        cancelButtonText: "Cancel",
        type: "warning",
      })
        .then(() => {
          var params = new URLSearchParams();
          params.append("id", tagid);
          this.$axios
            .delete(config.hostdev + "/v1/statistic/usertag", { data: params })
            .then(
              (response) => {
                console.log(response.data);
                this.loadtags();
              },
              (response) => {
                this.$message("fail to delete");
              }
            );
        })
        .catch(() => {
          // this.$message('cancel deletion');
        });
    },

    savetag: function () {
      this.$prompt("Please input tag name", "Info", {
        confirmButtonText: "Ok",
        cancelButtonText: "Cancel",
      }).then(({ value }) => {
        var params = new URLSearchParams();
        console.log(value);
        params.append("name", value);
        params.append("show", this.showtype);
        params.append("genre", this.genretype);
        params.append("channel", this.channeltype);
        params.append("video_type", this.videotype);
        params.append("vheight", this.videoheight);
        params.append("vmaf", this.meanvmaf);
        params.append("minvmaf", this.minvmaf);
        params.append("maxvmaf", this.maxvmaf);
        params.append("minssim", this.minssim);
        params.append("maxssim", this.maxssim);
        params.append("ssim", this.meanssim);
        params.append("peak_bitrate", this.meanpeak);
        params.append("minpeak", this.minpeak);
        params.append("maxpeak", this.maxpeak);
        params.append("average_bitrate", this.meanave);
        params.append("minave", this.minave);
        params.append("maxave", this.maxave);
        params.append("video_number", this.videonum);
        this.$axios.post(config.hostdev + "/v1/statistic/usertag", params).then(
          (response) => {
            console.log(response.data);
            this.loadtags();
            this.VideoInfoVisible = false;
          },
          (response) => {
            this.$message("fail to save");
          }
        );
      });
    },

    loadtags: function () {
      this.$axios.get(config.hostdev + "/v1/statistic/usertag").then(
        (response) => {
          var tagdata = JSON.parse(response.data)["value"];
          console.log(tagdata);
          this.usertagdata = [];
          if (tagdata != "") {
            // for(var i=0;i<tagdata.length;i++){
            //     tagdata[i]=tagdata[i].split('+');
            // }
            if (typeof tagdata != "undefined") {
              for (var i = 0; i < tagdata.length; i++) {
                this.usertagdata.push({
                  id: tagdata[i]["id"],
                  name: tagdata[i]["name"],
                  show: tagdata[i]["show"],
                  genre: tagdata[i]["genre"],
                  channel: tagdata[i]["channel"],
                  type: tagdata[i]["video_type"],
                  height: tagdata[i]["height"],
                });
              }
            }
          }
          // this.usertagdata = [
          //   {
          //     id: 1,
          //     name: "aaaaaaa",
          //     show: "show",
          //     genre: "genre",
          //     channel: "channel",
          //     type: "video_type",
          //     height: "height",
          //   },
          //   {
          //     id: 1,
          //     name: "bbbbbb",
          //     show: "show",
          //     genre: "genre",
          //     channel: "channel",
          //     type: "video_type",
          //     height: "height",
          //   },
          //   {
          //     id: 1,
          //     name: "cccccccc",
          //     show: "show",
          //     genre: "genre",
          //     channel: "channel",
          //     type: "video_type",
          //     height: "height",
          //   },
          // ];
        },
        (response) => {
          this.$message("fail to load tags");
        }
      );
    },
    searchvideodata: function () {
      this.showtype = "";
      for (var i = 0; i < this.selectedshow.length; i++) {
        if (i == 0) {
          this.showtype = this.showtype + this.selectedshow[0];
        } else {
          this.showtype = this.showtype + "," + this.selectedshow[i];
        }
      }
      this.genretype = "";
      for (var i = 0; i < this.selectedgenre.length; i++) {
        if (i == 0) {
          this.genretype = this.genretype + this.selectedgenre[0];
        } else {
          this.genretype = this.genretype + "," + this.selectedgenre[i];
        }
      }
      this.channeltype = "";
      for (var i = 0; i < this.selectedchannel.length; i++) {
        if (i == 0) {
          this.channeltype = this.channeltype + this.selectedchannel[0];
        } else {
          this.channeltype = this.channeltype + "," + this.selectedchannel[i];
        }
      }
      this.videotype = "";
      for (var i = 0; i < this.selectedtype.length; i++) {
        if (i == 0) {
          this.videotype = this.videotype + this.selectedtype[0];
        } else {
          this.videotype = this.videotype + "," + this.selectedtype[i];
        }
      }
      this.videoheight = "";
      for (var i = 0; i < this.selectedheight.length; i++) {
        if (i == 0) {
          this.videoheight = this.videoheight + this.selectedheight[0];
        } else {
          this.videoheight = this.videoheight + "," + this.selectedheight[i];
        }
      }
      if (
        this.showtype == "" ||
        this.genretype == "" ||
        this.channeltype == "" ||
        this.videotype == "" ||
        this.videoheight == ""
      ) {
        this.$alert("Please complete search requirements.", "Warning", {
          confirmButtonText: "Ok",
        });
      } else {
        var params = new URLSearchParams();
        params.append("show", this.showtype);
        params.append("genre", this.genretype);
        params.append("channel", this.channeltype);
        params.append("video_type", this.videotype);
        params.append("height", this.videoheight);
        this.$axios
          .post(config.hostdev + "/v1/statistic/videodata", params)
          .then(
            (response) => {
              var videoscores = JSON.parse(response.data)["value"].split("&");
              console.log(videoscores);
              this.meanvmaf = videoscores[0];
              this.minvmaf = videoscores[1];
              this.maxvmaf = videoscores[2];
              this.meanssim = videoscores[3];
              this.minssim = videoscores[4];
              this.maxssim = videoscores[5];
              this.meanpeak = videoscores[6];
              this.minpeak = videoscores[7];
              this.maxpeak = videoscores[8];
              this.meanave = videoscores[9];
              this.minave = videoscores[10];
              this.maxave = videoscores[11];
              this.videonum = videoscores[12];
              this.VideoInfoVisible = true;
            },
            (repsonse) => {
              this.$message("fail to search");
            }
          );
      }
    },
  },
};
</script>


<style lang="scss">
</style>
