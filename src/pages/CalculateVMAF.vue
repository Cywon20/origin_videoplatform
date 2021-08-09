<template>
  <div class="content">
    <!--4 Calculate VMAF -->
    <div>
      <a-tabs
        default-active-key="new"
        v-model="caltab"
        @change="calctabclick(caltab)"
      >
        <!-- new task -->
        <a-tab-pane
          key="new"
          tab="New Task"
        >
          <div class="vmaf_each_line">
            <span class="span_text">Source Video Path:</span>
            <a-input-search
              id="sourcevideoref"
              style="width:50%;"
              placeholder="Choose source video"
              :enter-button="sourcechoosestate"
              v-model="sourcevideo"
              size="large"
              ref="choosesource"
              @search="choosesourcevideo"
            >
              <a-icon
                slot="prefix"
                type="edit"
              />
            </a-input-search>
          </div>

          <div
            v-show="divSourceVisible==true"
            style="margin-left:10%;margin-top:20px"
          >
            <iframe
              ref="sourceiframe"
              name="sourceiframe"
              width="820px"
              height="600px"
              src=""
            ></iframe>
          </div>

          <div class="vmaf_each_line">

            <span class="span_text">Transcoded Video Path:</span>
            <a-input-search
              id="transcodedvideoref"
              style="width:50%;"
              placeholder="Choose transcoded video"
              :enter-button="transcodedchoosestate"
              v-model="transcodedvideo"
              size="large"
              ref="choosetranscoded"
              @search="choosetranscodedvideo"
            >
              <a-icon
                slot="prefix"
                type="edit"
              />
            </a-input-search>

          </div>
          <div
            v-show="divTranscodedVisible==true"
            style="margin-left:10%;margin-top:20px"
          >
            <iframe
              ref="transcodediframe"
              name="transcodediframe"
              width="820px"
              height="600px"
              src=""
            ></iframe>
          </div>
          <div class="vmaf_each_line">
            <span class="span_text">Ref Scan Type:</span>
            <a-switch
              v-model="reftype"
              checked-children="interlaced"
              un-checked-children="progressive"
            ></a-switch>
          </div>
          <div class="vmaf_each_line">
            <span class="span_text">Dis Scan Type:</span>
            <a-switch
              v-model="distype"
              checked-children="interlaced"
              un-checked-children="progressive"
            ></a-switch>
          </div>
          <div class="vmaf_each_line">
            <span class="span_text">Model:</span>
            <a-switch
              v-model="model"
              checked-children="phone"
              un-checked-children="tv"
            ></a-switch>
          </div>
          <div class="vmaf_each_line">

            <span class="span_text">Ref Start End:</span>
            <a-input
              v-model="refse"
              placeholder="start1,end1;start2,end2;...;startn,endn"
              size="large"
              style="width:50%;"
            >
              <a-icon
                slot="prefix"
                type="edit"
              />
            </a-input>

            <a-upload
              :action='importsrc'
              :showUploadList="false"
              @change="handleUpload"
            >
              <a-button
                type="primary"
                style="display: flex;align-items: center;margin-left:15px;"
                ref="uploadmetadata"
              >
                <a-icon type="upload" />Upload
              </a-button>
            </a-upload>
            <!-- <el-upload
              :action='importsrc'
              :show-file-list="false"
              style="float:right;margin-right:113px"
              :on-success="uploadmetadatajson"
              :file-list="filelist"
            >
              <el-button
                plain
                ref="uploadmetadata"
              >Upload</el-button>
            </el-upload> -->
          </div>
          <div class="vmaf_each_line">

            <span class="span_text">Dis Start End:</span>
            <a-input
              v-model="disse"
              placeholder="start1,end1;start2,end2;...;startn,endn"
              size="large"
              style="width:50%;"
            >
              <a-icon
                slot="prefix"
                type="edit"
              />
            </a-input>
          </div>
          <div class="vmaf_each_line">
            <span class="span_text">Subsample:</span>
            <a-input
              v-model="subsample"
              placeholder="default:25"
              size="large"
              style="width:50%;"
            >
              <a-icon
                slot="prefix"
                type="edit"
              />
            </a-input>
          </div>

          <a-button
            style="float:right;margin-top:30px;margin-right:20%;"
            size="large"
            v-on:click="calculatevmaf"
          >Calculate</a-button>

        </a-tab-pane>
        <!-- end of new task -->

        <!-- running tasks -->
        <a-tab-pane
          key="running"
          tab="Running Tasks"
          force-render
        >
          <div class="right_btn">
            <a-button
              type="primary"
              @click="calctabclick('running')"
              style="display:flex;align-items:center;margin: 10px;"
            >
              <a-icon type="reload" />Refresh
            </a-button>
          </div>

          <a-table
            :dataSource="calcdata"
            rowKey="createdat"
          >
            <a-table-column
              dataIndex="srcvideo"
              title="Source Video"
            ></a-table-column>
            <a-table-column
              dataIndex="tranvideo"
              title="Transcoded Video"
            ></a-table-column>
            <a-table-column
              dataIndex="createdat"
              title="Created Time"
            ></a-table-column>
            <a-table-column title="Action">
              <template slot-scope="scope">
                <a-button @click="showlog(scope.tranvideo)">show vmaflog</a-button>
              </template>
            </a-table-column>
          </a-table>

        </a-tab-pane>
        <!-- end of running tasks -->

        <!-- completed tasks -->
        <a-tab-pane
          key="completed"
          tab="Completed Tasks"
        >
          <div class="right_btn">
            <a-button
              type="primary"
              @click="deletehistory"
              style="display:flex;align-items:center;margin: 10px;"
            >
              <a-icon type="delete" />Delete All
            </a-button>

          </div>
          <a-table
            :dataSource="hisdata"
            rowKey="createdat"
          >
            <a-table-column
              dataIndex="srcvideo"
              title="Source Video"
            ></a-table-column>
            <a-table-column
              dataIndex="tranvideo"
              title="Transcoded Video"
            ></a-table-column>
            <a-table-column
              dataIndex="createdat"
              title="Created Time"
            ></a-table-column>
            <a-table-column title="Action">
              <template slot-scope="scope">
                <a-button
                  @click="showlog(scope.tranvideo)"
                  type="text"
                  size="small"
                >logfile</a-button>
                <a-button
                  @click="deleteone(scope.tranvideo)"
                  type="text"
                  size="small"
                >delete</a-button>
              </template>
            </a-table-column>
          </a-table>
        </a-tab-pane>
        <!-- end of completed tasks -->
      </a-tabs>
    </div>
    <!-- end of 4 Calculate VMAF -->

    <!-- 4 running tasks点了"show vmaflog"后出现的 -->
    <a-modal
      title="VMAF Log"
      width="70%"
      :visible.sync="LogFileVisible"
      @cancel="LogFileVisible = false"
      footer=''
    >

      <a-textarea
        ref='logfile'
        style="width:100%;height:400px"
        value=''
      ></a-textarea>

    </a-modal>

    <!-- end of 4 running tasks点了"show vmaflog"后出现的 -->
  </div>
</template>
<script>
import config from "../config";
export default {
  name: "CalculateVMAF",
  data() {
    return {
      filelist: [],
      uploadfilepath: "",
      importsrc: "",
      hisdata: [],
      caltab: "new",
      LogFileVisible: false,
      calcdata: [],
      reftype: false,
      distype: false,
      model: false,
      refse: "",
      disse: "",
      subsample: "",
      divTranscodedVisible: false,
      sourcechoosestate: "Choose",
      transcodedchoosestate: "Choose",
      sourcevideo: "",
      transcodedvideo: "",
      divSourceVisible: false,
      videoname: [],
    };
  },

  mounted: function () {
    let parentDomain = window.location.hostname;
    document.domain = parentDomain;

    this.$refs.sourceiframe.src = config.hostdev + "/sourcevideoapp";
    this.$refs.transcodediframe.src = config.hostdev + "/transcodedvideoapp";
    this.importsrc = config.hostdev + "/v1/streaming/uploadfile";

    this.loadhistory();
    window.vue = this;
  },
  methods: {
    handleUpload(info) {
      console.log(info);
      if (info.file.status !== "uploading") {
        console.log(info.file, info.fileList);
      }
      if (info.file.status === "done") {
        console.log(info.file.name);
        this.uploadmetadatajson(info.file, info.fileList[0]);
      } else if (info.file.status === "error") {
        this.$message.error(`${info.file.name} file upload failed.`);
      }
    },

    uploadmetadatajson: function (file, filelist) {
      console.log(file);
      console.log(filelist);
      console.log(filelist.url);
      this.$axios.get(filelist.url).then(
        (response) => {
          var metadata = response.data;
          var non_ad_time_intervals = metadata["non_ad_time_intervals"];
          var ref_start_end = "";
          var totaltime = 0;
          for (var i = 0; i < non_ad_time_intervals.length; i++) {
            ref_start_end +=
              non_ad_time_intervals[i][0] + "," + non_ad_time_intervals[i][1];
            if (i != non_ad_time_intervals.length - 1) {
              ref_start_end += ";";
            }
            totaltime =
              totaltime +
              non_ad_time_intervals[i][1] -
              non_ad_time_intervals[i][0];
          }
          this.refse = ref_start_end;
          var dis_start = parseFloat(metadata["preroll"]["preroll-duration"]);
          var dis_end = dis_start + parseFloat(totaltime);
          this.disse = dis_start.toString() + "," + dis_end.toString();
        },
        (response) => {
          this.$message("fail to upload metadata.json");
        }
      );
    },

    calctabclick: function (tabname) {
      console.log(tabname);
      if (tabname == "completed") {
        this.hisdata = [];
        this.loadhistory();
      }
      if (tabname == "running") {
        this.calcdata = [];
        this.loadrunningtask();
      }
    },

    deleteone: function (videoname) {
      this.$confirm("Are you sure to delete this history?", "info", {
        confirmButtonText: "Yes",
        cancelButtonText: "Cancel",
        type: "warning",
      })
        .then(() => {
          console.log("yes");
          var params = new URLSearchParams();
          params.append("videoname", videoname);
          params.append("num", "one");
          this.$axios
            .delete(config.hostdev + "/v1/calculate/history", { data: params })
            .then(
              (response) => {
                this.hisdata = [];
                this.loadhistory();
              },
              (repsonse) => {
                this.$message("fail to delete");
              }
            );
        })
        .catch(() => {
          // this.$message('cancel deletion');
        });
    },

    deletehistory: function () {
      this.$confirm("Are you sure to delete all the history?", "info", {
        confirmButtonText: "Yes",
        cancelButtonText: "Cancel",
        type: "warning",
      })
        .then(() => {
          var params = new URLSearchParams();
          params.append("num", "all");
          this.$axios
            .delete(config.hostdev + "/v1/calculate/history", { data: params })
            .then(
              (response) => {
                this.hisdata = [];
                this.loadhistory();
              },
              (response) => {
                this.$message("fail to delete history");
              }
            );
        })
        .catch(() => {
          // this.$message('cancel deletion');
        });
    },

    loadrunningtask: function () {
      console.log(this.$refs)
      this.$axios.get(config.hostdev + "/v1/calculate/running").then(
        (response) => {
          var runningtasks = JSON.parse(response.data)["value"];
          // for(var i=0;i<runningtasks.length;i++){
          //     runningtasks[i]=runningtasks[i].split('+');
          // }
          this.calcdata = [];
          for (var i = 0; i < runningtasks.length; i++) {
            this.calcdata.push({
              srcvideo: runningtasks[i]["sourcevideo"],
              tranvideo: runningtasks[i]["transcodedvideo"],
              createdat: runningtasks[i]["createdat"],
            });
          }
          // this.calcdata = [
          //   {
          //     srcvideo: "aaaaaaaaaaaaaa",
          //     tranvideo: "bbbbbbbbbbbbbbbbb",
          //     createdat: "2021.08.05 07:27:05",
          //   },
          //   {
          //     srcvideo: "ccccccccccccccccc",
          //     tranvideo: "ddddddddddddddddd",
          //     createdat: "2021.08.05 07:27:05",
          //   },
          // ];
          // for(var i=0;i<this.calcdata.length;i++){
          //     if(runningtasks.indexOf(this.calcdata[i])==-1){
          //         this.calcdata.splice(i,1);
          //     }
          // }
        },
        (response) => {
          this.$message("fail to load running tasks");
        }
      );
    },

    loadhistory: function () {
      this.$axios.get(config.hostdev + "/v1/calculate/history").then(
        (response) => {
          console.log(response);
          var msgarray = JSON.parse(response.data)["value"];
          // for(var i=0; i<msgarray.length ;i++){
          //     msgarray[i]=msgarray[i].split('+')
          // }
          if (typeof msgarray != "undefined") {
            for (var i = 0; i < msgarray.length; i++) {
              this.hisdata.push({
                srcvideo: msgarray[i]["sourcevideo"],
                tranvideo: msgarray[i]["transcodedvideo"],
                createdat: msgarray[i]["createdat"],
              });
            }
          }
        },
        (response) => {
          this.$message("fail to load calculate history");
        }
      );
    },

    showlog: function (videoname) {
      // var logname=videoname.split('.')[0]+'.vmaflog';
      console.log(videoname);
      var params = new URLSearchParams();
      params.append("logname", videoname);
      this.$axios.post(config.hostdev + "/v1/calculate/logfile", params).then(
        (response) => {
          this.$refs.logfile.value = response.data;
        },
        (response) => {
          this.$message("fail to load log file");
        }
      );
      this.LogFileVisible = true;
      console.log(videoname);
    },

    calculatevmaf: function () {
      var calflag = 1;
      if (calflag == 1) {
        var ffmpeginfo =
          this.sourcevideo +
          "&" +
          this.transcodedvideo +
          "&" +
          this.reftype +
          "&" +
          this.distype +
          "&" +
          this.model +
          "&" +
          this.refse +
          "&" +
          this.disse +
          "&" +
          this.subsample;
        var params = new URLSearchParams();
        params.append("ffmpeginfo", ffmpeginfo);
        this.$axios.post(config.hostdev + "/v1/calculate/running", params).then(
          (response) => {
            this.caltab = "running";
            // this.calcdata.pop();
            // if(response.data=='calculate failed'){
            //     this.$message('fail to calculate');
            //     // this.calcdata.pop();
            // }
            if (JSON.parse(response.data)["message"] == "task already exists") {
              this.$message("task already exists");
              // this.calcdata.pop();
            }
          },
          (response) => {
            this.$message("calculate failed");
          }
        );
        var myDate = new Date();
        var nowtime =
          myDate.toLocaleDateString() +
          "-" +
          myDate.getHours() +
          ":" +
          myDate.getMinutes() +
          ":" +
          myDate.getSeconds();
        this.calcdata.push({
          srcvideo: this.sourcevideo,
          tranvideo: this.transcodedvideo,
          createdat: nowtime,
        });
        console.log(ffmpeginfo);
      }
    },

    choosesourcevideo: function () {
      if (this.divSourceVisible == false) {
        this.sourcevideo = "/large";
        this.divSourceVisible = true;
        this.sourcechoosestate = "Confirm";
      } else {
        this.divSourceVisible = false;
        this.sourcechoosestate = "Choose";
        this.sourcevideo = sourceiframe.window.clickconfirm();
      }
    },

    choosetranscodedvideo: function () {
      if (this.divTranscodedVisible == false) {
        this.divTranscodedVisible = true;
        this.transcodedvideo = "/large";
        this.transcodedchoosestate = "Confirm";
      } else {
        this.divTranscodedVisible = false;
        this.transcodedchoosestate = "Choose";
        this.transcodedvideo = transcodediframe.window.clickconfirm();
      }
    },
  },
};
</script>
<style lang="scss">

</style>
