
<template>
  <div class="content">
    <!--1,Video Assets  -->
    <!-- 1的顶部按钮 -->
    <div class="right_btn">
      <a-button
        type="primary"
        icon="plus-circle"
        class="center_middle"
        @click="addasset"
        style="display: flex; align-items: center; justify-content: center"
      >New</a-button>
    </div>
    <!-- end of 1的顶部按钮 -->
    <!-- Assets List -->
    <a-table
      :columns="columns"
      :data-source="tabledata"
      rowKey="id"
    >
      <a
        slot="asset_name"
        slot-scope="asset_name"
      >{{ asset_name }}</a>
      <span slot="customTitle">
        <a-icon type="smile-o" /> Asset Name
      </span>
      <span
        slot="action"
        slot-scope="text, record"
      >
        <a @click="editasset(record)">
          <a-icon
            type="edit"
            style="margin-right: 10px; vertical-align: initial"
          />Edit
        </a>
        <a-divider type="vertical" />
        <a @click="deleteasset(record.radio)">
          <a-icon
            type="delete"
            style="margin-right: 10px; vertical-align: initial"
          />Delete
        </a>
        <a-divider type="vertical" />
      </span>
    </a-table>
    <!-- end of Assets List -->

    <!-- Edit Asset File -->
    <a-drawer
      title="Edit Asset File"
      placement="right"
      :width="1000"
      :visible.sync="addassetfiledialog"
      @close="addassetfiledialog = false"
    >
      <div class="">
        <a-input-search
          id="assetfolderid"
          ref="assetinput"
          placeholder="Click here to find asset file"
          :enter-button="assetdirstate"
          v-model="assetfilefolder"
          size="large"
          @search="searchassetfile"
          :loading="searchremotedir"
        />
        <div
          v-show="divassetVisible == true"
          style="margin-left: 0px; margin-top: 20px"
        >
          <iframe
            id="assetiframe"
            ref="assetiframe"
            name="assetiframe"
            width="100%"
            height="620px"
            :src="assetsrc"
          ></iframe>
        </div>
        <div
          v-show="assetresult == true"
          class="assetfilediv"
        >
          <div class="assetpdiv">
            <p>Search Results</p>
          </div>
          <div class="center_middle">
            <a-spin
              tip="Loading..."
              :spinning="loadsearchresult"
              style="margin-top: 30px; margin-bottom: 20px"
            >
            </a-spin>
          </div>

          <div
            class="ant-table-placeholder"
            v-if="tablesearchresult.length == 0"
          >
            <div class="ant-empty ant-empty-normal">
              <div class="ant-empty-image">
                <svg
                  width="64"
                  height="41"
                  viewBox="0 0 64 41"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <g
                    transform="translate(0 1)"
                    fill="none"
                    fillRule="evenodd"
                  >
                    <ellipse
                      fill="#F5F5F5"
                      cx="32"
                      cy="33"
                      rx="32"
                      ry="7"
                    ></ellipse>
                    <g
                      fillRule="nonzero"
                      stroke="#D9D9D9"
                    >
                      <path d="M55 12.76L44.854 1.258C44.367.474 43.656 0 42.907 0H21.093c-.749 0-1.46.474-1.947 1.257L9 12.761V22h46v-9.24z"></path>
                      <path
                        d="M41.613 15.931c0-1.605.994-2.93 2.227-2.931H55v18.137C55 33.26 53.68 35 52.05 35h-40.1C10.32 35 9 33.259 9 31.137V13h11.16c1.233 0 2.227 1.323 2.227 2.928v.022c0 1.605 1.005 2.901 2.237 2.901h14.752c1.232 0 2.237-1.308 2.237-2.913v-.007z"
                        fill="#FAFAFA"
                      ></path>
                    </g>
                  </g>
                </svg>
              </div>
              <p class="ant-empty-description">No Data</p>
            </div>
          </div>
          <a-checkbox-group
            class="ell-label"
            v-model="assetedfiles"
            :options="tablesearchresult"
            v-on:change="changeassetfile"
          >
            　　<span
              slot="label"
              :title="option.files"
              slot-scope="option"
            >{{
              option.files
            }}</span>
          </a-checkbox-group>
        </div>
        <div
          v-show="assetresult == true"
          class="assetedfilediv"
        >
          <div class="assetpdiv">
            <p style="width: 100px; float: left">Asset Files</p>
          </div>
          <div class="assetnamediv">
            <a-input
              placeholder="Asset Name"
              v-model="assetname"
              :disabled="inputassetname"
            >
              <a-icon
                slot="prefix"
                type="edit"
              />
            </a-input>
          </div>

          <div class="center_middle">
            <a-spin
              tip="Loading..."
              :spinning="loadassetfile"
              style="margin-top: 30px; margin-bottom: 20px"
            >
            </a-spin>
          </div>

          <div
            class="ant-table-placeholder"
            v-if="tableassetedfiles.length == 0"
          >
            <div class="ant-empty ant-empty-normal">
              <div class="ant-empty-image">
                <svg
                  width="64"
                  height="41"
                  viewBox="0 0 64 41"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <g
                    transform="translate(0 1)"
                    fill="none"
                    fillRule="evenodd"
                  >
                    <ellipse
                      fill="#F5F5F5"
                      cx="32"
                      cy="33"
                      rx="32"
                      ry="7"
                    ></ellipse>
                    <g
                      fillRule="nonzero"
                      stroke="#D9D9D9"
                    >
                      <path d="M55 12.76L44.854 1.258C44.367.474 43.656 0 42.907 0H21.093c-.749 0-1.46.474-1.947 1.257L9 12.761V22h46v-9.24z"></path>
                      <path
                        d="M41.613 15.931c0-1.605.994-2.93 2.227-2.931H55v18.137C55 33.26 53.68 35 52.05 35h-40.1C10.32 35 9 33.259 9 31.137V13h11.16c1.233 0 2.227 1.323 2.227 2.928v.022c0 1.605 1.005 2.901 2.237 2.901h14.752c1.232 0 2.237-1.308 2.237-2.913v-.007z"
                        fill="#FAFAFA"
                      ></path>
                    </g>
                  </g>
                </svg>
              </div>
              <p class="ant-empty-description">No Data</p>
            </div>
          </div>
          <div>
            <div
              v-for="item in tableassetedfiles"
              :key="item.files"
              class="each_assetedfile"
            >
              <a-tooltip>
                <template slot="title">
                  {{ item.filepath }}
                </template>
                {{ item.files }}
              </a-tooltip>
              <a-button
                type="primary"
                shape="circle"
                icon="delete"
                @click="deletefileinasset(item.files)"
              />
            </div>
          </div>
        </div>
        <a-button
          v-show="assetresult == true"
          style="position: absolute; right: 4%; bottom: 2%; width: 10%"
          v-on:click="changeassetname"
        >Save</a-button>
      </div>
    </a-drawer>
    <!-- end of Edit Asset File -->
    <!--1,Video Assets  -->
  </div>
</template>
<script>
// choose->关闭divasset，从后端拿到文件数据
import config from "../config";
export default {
  name: "VideoAssets",
  data() {
    return {
      columns: [
        {
          dataIndex: "radio",
          key: "radio",
          slots: { title: "customTitle" },
          scopedSlots: { customRender: "radio" },
        },
        {
          title: "Asset Files",
          dataIndex: "stringfilenames",
          key: "stringfilenames",
        },

        {
          title: "Action",
          key: "action",
          scopedSlots: { customRender: "action" },
        },
      ],
      tabledata: [],
      // assetdirstate: "Choose Remote Dir",
      assetdirstate: "Search Dir",
      assetresult: true,
      assetsrc: "",
      //show the minio
      divassetVisible: false,
      inputassetname: false,
      searchremotedir: false,
      loadsearchresult: false,
      loadassetfile: false,
      //show the dialog
      addassetfiledialog: false,
      tableassetedfiles: [],

      tablesearchresult: [
        // { value: "abc", files: "abc" },
        // { value: "e", files: "e" },
        // { value: "asdsfbc", files: "asdfdsbc" },
      ],

      assetnamelist: [],
      assetfilelist: [],
      assetname: "",
      assetedfiles: [],
      filetobeasseted: [],
      assetfilefolder: "",
      assetfolders: [],
      lastassetfolder: [],
      changetype: "new",
    };
  },

  mounted: function () {
    let parentDomain = window.location.hostname;
    console.log(parentDomain);
    document.domain = parentDomain;

    // this.assetsrc = config.hostdev + "/chooseassetapp";
    this.assetsrc = config.hostminio;
    window.vue = this;
    if (this.tabledata.length == 0) {
      this.getassetfiles();
    }
    window.addEventListener("message", this.handelIframe);
  },
  methods: {
    //点击输入框，显示minio
    showchooseasset: function () {
      // open div and
      this.divassetVisible = true;
      this.assetresult = false;
      // console.log("hit");
    },

    addasset: function () {
      this.assetfilefolder = "";
      this.tablesearchresult = [
        // { value: "abc", files: "abc" },
        // { value: "e", files: "e" },
        // { value: "asdsfbc", files: "asdfdsbc" },
      ];

      this.addassetfiledialog = true;
      this.changetype = "new";
      this.assetname = "";
      this.assetedfiles = [];
      this.tableassetedfiles = [];
      this.inputassetname = false;
      this.assetfolders = [];
    },

    deletefileinasset: function (filetodelete) {
      console.log(filetodelete);
      this.assetedfiles.splice(this.assetedfiles.indexOf(filetodelete), 1);
      for (var i = 0; i < this.tableassetedfiles.length; i++) {
        if (this.tableassetedfiles[i].files == filetodelete) {
          this.tableassetedfiles.splice(i, 1);
          this.assetfolders.splice(i, 1);
          break;
        }
      }
    },

    editasset: function (assetinfo) {
      this.loadassetfile = true;
      this.tableassetedfiles = [];
      this.tablesearchresult = [];
      this.assetfilefolder = "";
      this.assetname = assetinfo.radio;
      this.addassetfiledialog = true;
      this.changetype = "edit";
      this.inputassetname = true;

      this.assetedfiles = assetinfo.stringfilenames.split(",");
      var params = new URLSearchParams();
      params.append("assetname", assetinfo.radio);
      this.$axios
        .post(config.hostdev + "/v1/compare/assetfile2path", params)
        .then(
          (response) => {
            this.assetfolders = JSON.parse(response.data)
              ["value"].split("'")[0]
              .split(",");
            for (var i = 0; i < this.assetedfiles.length; i++) {
              this.tableassetedfiles.push({
                files: this.assetedfiles[i],
                filepath: this.assetfolders[i],
              });
            }
            this.loadassetfile = false;
          },
          (response) => {
            this.loadassetfile = false;
            this.$message("get asset file path failed");
          }
        );
    },
    closechooseasset: function () {
      console.log("closing remote dir");
      // this.assetdirstate = "Choose Remote Dir";
      this.divassetVisible = false;
      this.assetresult = true;
      // this.assetfilefolder = assetiframe.window.clickconfirm();
      // this.searchremotedir = true;
    },

    handelIframe: function (msg) {
      // console.log(this.$refs.assetinput);
      console.log("msg.data");
      this.assetfilefolder = "/large" + msg.data;
      // this.closechooseasset();
    },

    deleteasset: function (assetname) {
      var params = new URLSearchParams();
      params.append("assetname", assetname);
      this.$axios
        .delete(config.hostdev + "/v1/compare/assetfiles", { data: params })
        .then(
          (response) => {
            // loadfiles=response.data;
            if (JSON.parse(response.data)["status"] == "fail") {
              this.$message("fail to delete asset");
            } else if (JSON.parse(response.data)["status"] == "success") {
              this.$message({
                showClose: true,
                message: "delete success",
                type: "success",
              });
            }
            this.tabledata = [];
            this.getassetfiles();
          },
          (response) => {
            this.$message("delete failed");
          }
        );
    },

    changeassetfile: function () {
      // console.log(this.assetedfiles);
      this.tableassetedfiles = [];
      for (var i = 0; i < this.assetedfiles.length; i++) {
        this.tableassetedfiles.push({
          files: this.assetedfiles[i],
          filepath: this.assetfolders[i],
        });
      }
    },

    changeassetname: function () {
      if (this.assetname == "") {
        this.$message({
          showClose: true,
          message: "please input asset name!",
          type: "warning",
        });
        return;
      }
      for (
        var i = this.assetfolders.length;
        i < this.tableassetedfiles.length;
        i++
      ) {
        this.assetfolders.push(this.lastassetfolder);
      }
      this.inputassetname = false;
      this.loadassetfile = false;
      var params = new URLSearchParams();
      var allassetfiles = [];
      for (var i = 0; i < this.tableassetedfiles.length; i++) {
        allassetfiles.push(this.tableassetedfiles[i].files); //xxxx.json组成的[]
      }
      params.append("changetype", this.changetype);
      params.append("assetedfiles", allassetfiles);
      params.append("assetname", this.assetname);
      params.append("assetfilefolder", this.assetfolders);
      this.$axios.post(config.hostdev + "/v1/compare/assetfiles", params).then(
        (response) => {
          // loadfiles=response.data;
          if (JSON.parse(response.data)["status"] == "success") {
            this.$message({
              showClose: true,
              message: "save success",
              type: "success",
            });
          } else {
            this.$message(JSON.parse(response.data)["message"]);
          }
          this.tabledata = [];
          this.getassetfiles();
        },
        (response) => {
          this.$message("save failed");
          this.tabledata = [];
          this.getassetfiles();
        }
      );
      this.addassetfiledialog = false;
    },
    // 打开对应的
    searchassetfile: function () {
      if (this.divassetVisible == false) {
        // 点了"Choose Remote Dir"
        this.divassetVisible = true;
        this.assetresult = false;
        this.assetdirstate = "Confirm Dir";
        // console.log("open minio");
      } else {
        // 点了"Search Remote Dir"，
        // 改成点击确认事件
        //返回选中的文件名
        // this.assetfilefolder = assetiframe.clickconfirm();
        this.assetdirstate = "Search Dir";
        this.divassetVisible = false;
        this.assetresult = true;
        //-----换窗口结束
        // this.searchremotedir = true;
        //在表格中显示loading
        this.loadsearchresult = true;
        // console.log("in confirm file");
        // console.log(this.lastassetfolder);
        for (
          var i = this.assetfolders.length;
          i < this.tableassetedfiles.length;
          i++
        ) {
          this.assetfolders.push(this.lastassetfolder);
        }
        this.lastassetfolder = this.assetfilefolder;
        var params = new URLSearchParams();
        params.append("assetfilefolder", this.assetfilefolder);
        this.$axios
          .post(config.hostdev + "/v1/compare/assetpath2file", params)
          .then(
            (response) => {
              // loadfiles=response.data;
              this.tablesearchresult = [];
              if (JSON.parse(response.data)["status"] == "fail") {
                this.$message("path does not exist");
                this.loadsearchresult = false;
                return;
              }
              this.filetobeasseted = JSON.parse(response.data)["value"].split(
                ","
              );
              console.log("filetobeasseted");
              this.filetobeasseted.pop();
              this.filetobeasseted.sort();
              for (var i = 0; i < this.filetobeasseted.length; i++) {
                this.tablesearchresult.push({
                  value: this.filetobeasseted[i],
                  files: this.filetobeasseted[i],
                });
              }

              this.loadsearchresult = false;
              this.searchremotedir = false;
            },
            (response) => {
              this.$message("load failed");
              this.tablesearchresult = [];
              this.loadsearchresult = false;
              this.searchremotedir = false;
            }
          );
      }
    },
    //asset之后的数据
    getassetfiles: function () {
      console.log("get asset files.");
      this.assetfilelist = [];
      this.assetnamelist = [];
      this.$axios.get(config.hostdev + "/v1/compare/assetfiles").then(
        (response) => {
          console.log(response);
          if (response.data["status"] == "fail") {
            this.$message("fail to get assets");
          } else {
            var responselist = JSON.parse(response.data)["value"];
            // console.log(responselist);
            if (typeof responselist != "undefined") {
              for (var i = 0; i < responselist.length; i++) {
                this.assetnamelist.push(responselist[i]["assetname"]);
                var responsefile = responselist[i]["assetfiles"].split(",");
                var assetfilelabel = [];
                this.assetfilelist.push([responsefile]);
                for (var j = 0; j < responsefile.length; j++) {
                  assetfilelabel.push(
                    responsefile[j] +
                      "&" +
                      responselist[i]["assetname"].toString()
                  );
                }

                this.tabledata.push({
                  id: i + 1,
                  filelabel: assetfilelabel,
                  files: this.assetfilelist[i],
                  radio: this.assetnamelist[i],
                  stringfiles: assetfilelabel.toString(),
                  stringfilenames: this.assetfilelist[i].toString(),
                });
              }
            }
          }
        },
        (error) => {
          this.$message("get asset file error");
        }
      );
    },
  },
};
</script>
<style>
.ell-label {
  display: flex;
  flex-direction: column;
}
.ant-checkbox-group-item:hover,
.each_assetedfile:hover {
  background: rgba(221, 221, 221, 0.5);
}
.ant-checkbox-group-item,
.each_assetedfile {
  padding: 22px;
  border-bottom: 1px solid #ebeef5;
  width: 100% !important;
  text-overflow: ellipsis;
  overflow: hidden;
  white-space: nowrap;
}
.each_assetedfile {
  display: flex;
  align-items: center;
  justify-content: space-between;
}
</style>
