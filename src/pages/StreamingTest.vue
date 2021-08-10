<template>
  <div class="content">
    <!--6 Streaming Test -->
    <div>
      <a-tabs
        v-model="streamingtab"
        default-active-key="preset"
        @change="clickstreamingtab"
      >
        <!-- Bandwidth Preset -->
        <a-tab-pane
          key="preset"
          tab="Bandwidth Preset"
        >
          <div
            class="right_btn"
            style="margin-bottom:15px;"
          >
            <a-button
              style="display:flex;align-items:center;"
              v-on:click="addpreset"
              size="small"
            >
              <a-icon type="plus" />New
            </a-button>
            <a-button
              style="display:flex;align-items:center;margin-left:15px;"
              v-on:click="exportpreset"
              size="small"
            >
              <a-icon type="export" />Export
            </a-button>
            <a-upload
              :action='importsrc'
              :showUploadList="false"
              @change="handleImport"
            >
              <a-button
                style="display: flex;align-items: center;margin-left:15px;"
                size="small"
              >
                <a-icon type="import" />Import
              </a-button>
            </a-upload>
            <!-- <el-upload
              :action="importsrc"
              :show-file-list="false"
              :on-error="importpresetsucess"
              :on-success="importpresetsucess"
              :file-list="filelist"
            >

              <el-button
                type="text"
                icon="el-icon-upload2"
              >Import</el-button>
            </el-upload> -->
          </div>

          <a-table
            :dataSource="presetdata"
            rowKey='id'
            :rowSelection="{selectedRowKeys: checkedpresets, onChange:onSelectChange,type:'checkbox'}"
          >
            <a-table-column
              dataIndex="id"
              title="id"
            >
            </a-table-column>
            <a-table-column
              dataIndex="name"
              title="name"
            ></a-table-column>
            <a-table-column title="action">
              <template slot-scope="scope">
                <a @click="
                    editpreset(
                      scope.id,
                      scope.actual_bandwidth,
                      scope.name
                    )
                  ">
                  <a-icon
                    type="edit"
                    style="margin-right:10px;vertical-align: initial;"
                  />Edit
                </a>
                <a-divider type="vertical" />
                <a @click="deletepreset(scope.id)">
                  <a-icon
                    type="delete"
                    style="margin-right:10px;vertical-align: initial;"
                  />Delete
                </a>
                <a-divider type="vertical" />
              </template>
            </a-table-column>
          </a-table>
        </a-tab-pane>
        <!-- end of Bandwidth Preset -->

        <!-- Simulation Sample -->
        <a-tab-pane
          key="sample"
          tab="Simulation Sample"
          force-render
        >
          <div
            class="right_btn"
            style="margin-bottom:15px;"
          >
            <a-button
              style="display:flex;align-items:center;"
              v-on:click="addsample"
              type="primary"
            >
              <a-icon type="plus" />New
            </a-button>
          </div>
          <a-table
            :dataSource="sampledata"
            rowKey="id"
          >
            <a-table-column
              dataIndex="id"
              title="id"
            ></a-table-column>
            <a-table-column
              dataIndex="name"
              title="name"
            ></a-table-column>
            <a-table-column
              dataIndex="content_stream"
              title="content stream"
            ></a-table-column>
            <a-table-column title="action">
              <template slot-scope="scope">
                <a @click="
                    editsample(
                      scope.id,
                      scope.ad_breaks,
                      scope.content_stream,
                      scope.name
                    )
                  ">
                  <a-icon
                    type="edit"
                    style="margin-right:10px;vertical-align: initial;"
                  />Edit
                </a>
                <a-divider type="vertical" />
                <a @click="deletesample(scope.id)">
                  <a-icon
                    type="delete"
                    style="margin-right:10px;vertical-align: initial;"
                  />Delete
                </a>
                <a-divider type="vertical" />
              </template>
            </a-table-column>
          </a-table>
        </a-tab-pane>
        <!-- end of Simulation Sample -->

        <!-- Streaming Tasks -->
        <a-tab-pane
          key="tasks"
          tab="Streaming Tasks"
        >
          <!-- <el-checkbox
            v-model="taskall"
            v-on:change="selectalltask"
            style="float: left; margin-top: 13px; margin-left: 12px"
          >Select All</el-checkbox> -->
          <div
            class="right_btn"
            style="margin-bottom:15px;"
          >
            <a-button
              style="display:flex;align-items:center;"
              v-on:click="addtask"
              size="small"
            >
              <a-icon type="plus" />New
            </a-button>
            <a-button
              style="display:flex;align-items:center;margin-left:15px;"
              v-on:click="showsummary"
              size="small"
            >
              <a-icon type="database" />Summary
            </a-button>
            <a-button
              style="display:flex;align-items:center;margin-left:15px;"
              v-on:click="visualizetasks"
              size="small"
            >
              <a-icon type="picture" />Visualization
            </a-button>
            <a-button
              style="display:flex;align-items:center;margin-left:15px;"
              v-on:click="exporttask"
              size="small"
            >
              <a-icon type="export" />Export
            </a-button>
            <a-upload
              :action='importsrc'
              :showUploadList="false"
              @change="handleImport_task"
            >
              <a-button
                style="display: flex;align-items: center;margin-left:15px;"
                size="small"
              >
                <a-icon type="import" />Import
              </a-button>
            </a-upload>
            <!-- <el-upload
              :action="importsrc"
              :show-file-list="false"
              :on-error="importtasksucess"
              :on-success="importtasksucess"
              :file-list="filelist"
            >
              <el-button
                type="text"
                icon="el-icon-upload2"
              >Import</el-button>
            </el-upload> -->

            <input
              ref="importfile"
              type="file"
              name="importfile"
              style="display: none"
            />
          </div>
          <a-table
            :dataSource="tasksdata"
            rowKey='id'
            :rowSelection="{selectedRowKeys: checkedtasks, onChange:onSelectChange_tasks,type:'checkbox'}"
          >
            <a-table-column
              dataIndex="id"
              title="id"
            >
            </a-table-column>
            <a-table-column
              dataIndex="name"
              title="name"
            ></a-table-column>
            <a-table-column
              dataIndex="overall_time"
              title="overall time"
            ></a-table-column>
            <a-table-column
              dataIndex="content_stream"
              title="content stream"
            ></a-table-column>
            <a-table-column title="action">
              <template slot-scope="scope">
                <a-button
                  style="display: inline-flex;align-items: center;margin-left:15px;"
                  @click="drawsinglechart(scope.id)"
                  size="small"
                >visualize</a-button>
                <a-button
                  style="display: inline-flex;align-items: center;margin-left:15px;"
                  @click="deletetask(scope.id)"
                  size="small"
                >delete</a-button>
                <a-button
                  style="display: inline-flex;align-items: center;margin-left:15px;"
                  @click="
                    edittask(
                      scope.id,
                      scope.name,
                      scope.preset_name,
                      scope.sample_name,
                      scope.platform_id
                    )
                  "
                  size="small"
                >edit</a-button>
                <a-button
                  style="display: inline-flex;align-items: center;margin-left:15px;"
                  @click="
                    duplicatetask(
                      scope.preset_name,
                      scope.sample_name,
                      scope.platform_id
                    )
                  "
                  size="small"
                >duplicate</a-button>
                <a-button
                  @click="showqr(scope.id)"
                  size="small"
                  style="display: inline-flex;align-items: center;margin-left:15px;"
                >
                  <a-icon type="eye" />QR
                </a-button>
              </template>
            </a-table-column>
          </a-table>
        </a-tab-pane>
        <!-- end of Streaming Tasks -->

        <!-- Task Set -->
        <a-tab-pane
          key="set"
          tab="Task Set"
        >
          <div class="right_btn">
            <a-button
              type="primary"
              @click="addtaskset"
              style="display:flex;align-items: center;margin-left:15px;"
            >
              <a-icon type="plus" />New
            </a-button>
          </div>
          <a-table
            :dataSource="taskset"
            rowKey="id"
          >
            <a-table-column
              dataIndex="id"
              title="id"
            ></a-table-column>
            <a-table-column
              dataIndex="name"
              title="name"
            ></a-table-column>
            <a-table-column
              dataIndex="start_id"
              title="start"
            ></a-table-column>
            <a-table-column
              dataIndex="end_id"
              title="end"
            ></a-table-column>
            <a-table-column title="action">
              <template slot-scope="scope">
                <a-button
                  @click="runtask(scope.rowid, scope.name)"
                  style="display: inline-flex;align-items: center;"
                  size="small"
                >
                  <a-icon type="caret-right" />run
                </a-button>
                <a-button
                  @click="tasksummary(scope.name)"
                  style="display: inline-flex;align-items: center;margin-left:15px;"
                  size="small"
                >
                  <a-icon type="database" />summary
                </a-button>
              </template>
            </a-table-column>
          </a-table>
        </a-tab-pane>
        <!-- end of Task Set -->

        <!-- Visualization -->
        <a-tab-pane
          key="visualization"
          tab="Visualization"
        >
          <div
            v-for="(summary, index) in sessionSummaries"
            :key=summary
          >
            <div style="margin-top: 10px; margin-bottom: 16px">
              <span>{{ summary.task_name }}</span>
            </div>
            <div
              :id="'echart' + index"
              style="width: 100%; height: 450px"
            ></div>
          </div>
          <div>
            <table
              border="1"
              rules="all"
            >
              <thead>
                <tr>
                  <th></th>
                  <th>Startup Time</th>
                  <th>Startup Bitrate</th>
                  <th>Average Bitrate</th>
                  <th>Bitrate Switches</th>
                  <th>Rebuffer Count</th>
                  <th>Rebuffer Time</th>
                  <th>Average Buffer Length</th>
                </tr>
              </thead>
              <tbody>
                <tr
                  v-for="summary in sessionSummaries"
                  :key=summary
                >
                  <td class="summary-td">
                    <a
                      :href="summary.task_link"
                      target="_blank"
                    >{{
                      summary.task_name
                    }}</a>
                  </td>
                  <td class="summary-td">{{ summary.startup_time }}</td>
                  <td class="summary-td">{{ summary.startup_bitrate }}</td>
                  <td class="summary-td">{{ summary.average_bitrate }}</td>
                  <td class="summary-td">{{ summary.bitrate_switches }}</td>
                  <td class="summary-td">{{ summary.rebuffer_count }}</td>
                  <td class="summary-td">{{ summary.rebuffer_time }}</td>
                  <td class="summary-td">{{ summary.avg_buffer_length }}</td>
                </tr>
              </tbody>
            </table>
          </div>
        </a-tab-pane>
        <!-- end of Visualization -->
      </a-tabs>
    </div>
    <!-- end of 6 Streaming Test -->

    <!-- 6点了Streaming Tasks的"Summary"后出现的 -->
    <a-modal
      title="Taks Summary"
      :visible.sync="SummaryVisible"
      footer=''
      @cancel="SummaryVisible=false"
      width="70%"
    >
      <div>
        <table
          border="1"
          rules="all"
        >
          <thead>
            <tr>
              <th></th>
              <th>Startup Time</th>
              <th>Startup Bitrate</th>
              <th>Average Bitrate</th>
              <th>Bitrate Switches</th>
              <th>Rebuffer Count</th>
              <th>Rebuffer Time</th>
              <th>Average Buffer Length</th>
            </tr>
          </thead>
          <tbody>
            <tr
              v-for="summary in sessionSummaries"
              :key="summary"
            >
              <td class="summary-td">
                <a
                  :href="summary.task_link"
                  target="_blank"
                >{{
                  summary.task_name
                }}</a>
              </td>
              <td class="summary-td">{{ summary.startup_time }}</td>
              <td class="summary-td">{{ summary.startup_bitrate }}</td>
              <td class="summary-td">{{ summary.average_bitrate }}</td>
              <td class="summary-td">{{ summary.bitrate_switches }}</td>
              <td class="summary-td">{{ summary.rebuffer_count }}</td>
              <td class="summary-td">{{ summary.rebuffer_time }}</td>
              <td class="summary-td">{{ summary.avg_buffer_length }}</td>
            </tr>
          </tbody>
        </table>
      </div>
    </a-modal>
    <!-- end of 6点了Streaming Tasks的"Summary"后出现的 -->

    <!-- 6 Task Set 点了"New"后出现的 -->
    <a-modal
      title="Add New Task Set"
      :visible.sync="AddTaskSetVisible"
      footer=''
      @cancel="AddTaskSetVisible=false"
      width="40%"
    >
      <span style="font-weight: bold; margin-right: 5px; margin-left: 20px">Set Name:</span>
      <a-input
        v-model="tasksetname"
        style="width: 440px; margin-right: 10px"
        placeholder="Input task set name"
      ></a-input><br /><br />
      <span style="font-weight: bold; margin-right: 5px; margin-left: 34px">Start ID:</span>
      <a-input
        v-model="setstartid"
        style="width: 440px; margin-right: 10px"
        placeholder="Input start id"
      ></a-input><br /><br />
      <span style="font-weight: bold; margin-right: 5px; margin-left: 40px">End ID:</span>
      <a-input
        v-model="setendid"
        style="width: 440px; margin-right: 10px"
        placeholder="Input end id"
      ></a-input><br /><br /><br />
      <div align="center">
        <a-button @click="submittaskset">Submit</a-button>
      </div>
    </a-modal>
    <!-- end of 6 Task Set 点了"New"后出现的 -->

    <!-- 6里面的 -->
    <a-modal
      title="Run Task Set"
      :visible.sync="RunVisible"
      footer=''
      @cancel="RunVisible=false"
      width="40%"
    >
      <span style="font-weight: bold; margin-right: 5px; margin-left: 39px">Name:</span>
      <a-input
        v-model="runname"
        style="width: 440px; margin-right: 10px"
        placeholder="Input new name"
      ></a-input><br /><br />
      <span style="font-weight: bold; margin-right: 5px; margin-left: 28px">Params:</span>
      <a-input
        v-model="runparams"
        style="width: 440px; margin-right: 10px"
        placeholder="Input params"
      ></a-input><br /><br />
      <div align="center">
        <a-button @click="submitruntaskset">Submit</a-button>
      </div>
    </a-modal>

    <!-- end of 6里面的 -->

    <!-- 6里面的 -->
    <a-modal
      title="Run task set summary"
      :visible.sync="RunTaskSetVisible"
      footer=''
      @cancel="RunTaskSetVisible=false"
      width="45%"
    >
      <a-cascader
        :options="options"
        v-model="selectedrunset"
        style="margin-left: 10px; width: 90%"
        @change="showsetsummary"
      >
      </a-cascader>
      <br /><br />
      <div>
        <table
          style="margin-left: 10px"
          border="1"
          rules="all"
        >
          <thead>
            <tr>
              <th></th>
              <th>Startup Time</th>
              <th>Startup Bitrate</th>
              <th>Average Bitrate</th>
              <th>Bitrate Switches</th>
              <th>Rebuffer Count</th>
              <th>Rebuffer Time</th>
              <th>Average Buffer Length</th>
            </tr>
          </thead>
          <tbody>
            <tr
              v-for="summary in sessionSummaries"
              :key=summary
            >
              <td class="summary-td">
                <a
                  :href="summary.task_link"
                  target="_blank"
                >{{
                  summary.task_name
                }}</a>
              </td>
              <td class="summary-td">{{ summary.startup_time }}</td>
              <td class="summary-td">{{ summary.startup_bitrate }}</td>
              <td class="summary-td">{{ summary.average_bitrate }}</td>
              <td class="summary-td">{{ summary.bitrate_switches }}</td>
              <td class="summary-td">{{ summary.rebuffer_count }}</td>
              <td class="summary-td">{{ summary.rebuffer_time }}</td>
              <td class="summary-td">{{ summary.avg_buffer_length }}</td>
            </tr>
          </tbody>
        </table>
      </div>
      <br />
      <br />
      <a-button
        type="text"
        @click="runqrcode"
        style="float: right;"
      >show qr code</a-button>
      <br />
    </a-modal>
    <!-- end of 6里面的 -->

    <!-- 6 Bindwidth Preset 点了"New" or "edit" -->
    <a-modal
      title="Add New Preset"
      :visible.sync="PresetVisible"
      footer=''
      @cancel="PresetVisible=false"
      width="40%"
    >
      <span style="font-weight: bold; margin-right: 5px">Actual Bandwidth:</span>
      <a-input
        v-model="preset_actual"
        placeholder="[{'time':xx,'value':xx},{'time':xx,'value':xx}]"
      ></a-input><br /><br />
      <span style="font-weight: bold; margin-right: 5px">Preset Name:</span>
      <a-input
        v-model="preset_name"
        placeholder="network preset name"
      ></a-input><br /><br />
      <br />
      <div align="center">
        <a-button @click="submitpreset">Submit</a-button>
        <a-button
          @click="previewpreset"
          style="margin-left:20px;"
        >Preview</a-button>
      </div>
    </a-modal>
    <!-- end of 6 Bindwidth Preset 点了"New" or "edit" -->

    <!-- 上面再点了"Preview" -->
    <a-modal
      :title="previewname"
      :visible.sync="PreviewVisible"
      footer=''
      @cancel="PreviewVisible=false"
      width="70%"
    >
      <div
        id="previewid"
        style="width: 90%; height: 450px"
      ></div>
    </a-modal>
    <!-- end of 上面再点了"Preview" -->

    <!-- 6 Simulation Sample 点"New" or "edit" -->
    <a-modal
      title="Add New Sample"
      :visible.sync="SampleVisible"
      footer=''
      @cancel="SampleVisible=false"
      width="40%"
    >
      <span style="font-weight: bold; margin-right: 5px">Ad Breaks:</span>
      <a-input
        v-model="sample_ad"
        placeholder="[{'time':xx,'value':xx},{'time':xx,'value':xx}]"
      ></a-input><br /><br />
      <span style="font-weight: bold; margin-right: 5px">Content Stream:</span>
      <a-input
        v-model="sample_content"
        placeholder="url for main video stream"
      ></a-input><br /><br />
      <span style="font-weight: bold; margin-right: 5px">Sample Name:</span>
      <a-input
        v-model="sample_name"
        placeholder="video sample name"
      ></a-input><br /><br />
      <br />
      <div align="center">
        <a-button @click="submitsample">Submit</a-button>
      </div>
    </a-modal>
    <!--end of 6 Simulation Sample 点"New" or "edit"-->

    <!-- 6 Streaming Tasks 点"New" or "edit" -->
    <a-modal
      title="Add New Task"
      :visible.sync="TaskVisible"
      footer=''
      @cancel="TaskVisible=false"
      width="40%"
    >
      <span style="font-weight: bold; margin-right: 5px; margin-left: 20px">Name:</span>
      <a-input
        v-model="task_name"
        style="width: 80%; margin-right: 10px"
        placeholder="Input task name"
      ></a-input><br /><br />
      <span style="font-weight: bold; margin-right: 5px; margin-left: 15px">Preset:</span>
      <a-select
        style="width:80%"
        v-model="selectedpreset"
        placeholder="Choose a preset"
      >
        <a-select-option
          v-for="item in presetdata"
          :key="item.id"
          :label="item.name"
          :value="item.id"
        >{{item.name}}</a-select-option>
      </a-select><br /><br />
      <span style="font-weight: bold; margin-right: 5px; margin-left: 10px">Sample:</span>
      <a-select
        style="width:80%"
        v-model="selectedsample"
        placeholder="Choose a sample"
      >
        <a-select-option
          v-for="item in sampledata"
          :key="item.id"
          :label="item.name"
          :value="item.id"
        >{{item.name}}</a-select-option>
      </a-select><br /><br />
      <span style="font-weight: bold; margin-right: 5px; margin-left: 5px">Platform:</span>
      <a-select
        style="width:80%"
        v-model="selectedplatform"
        placeholder="Choose a platform"
      >
        <a-select-option
          v-for="item in platform"
          :key="item.id"
          :label="item.name"
          :value="item.id"
        >{{item.name}}</a-select-option>
      </a-select><br /><br /><br />
      <div align="center">
        <a-button @click="submittask">Submit</a-button>
      </div>
    </a-modal>
    <!--end of 6 Streaming Tasks 点"New" or "edit" -->
  </div>
</template>
<script>
import config from "../config";
export default {
  name: "StreamingTest",
  data() {
    return {
      runtaskname: "",
      runtaskid: "",
      runparams: "",
      runname: "",
      RunVisible: false,
      runsets: [],
      options: [],
      selectedrunset: [],
      run_task_start: "",
      run_task_end: "",
      RunTaskSetVisible: false,
      tasksetname: "",
      setstartid: "",
      setendid: "",
      AddTaskSetVisible: false,
      taskset: [],
      SummaryVisible: false,
      taskall: "",
      presetall: "",
      filelist: [],
      importsrc: "",
      previewname: "",
      PreviewVisible: false,
      checkedpresets: [],
      sessionSummaries: [],
      checkedtasks: [],
      edittaskid: "",
      tasksubmitway: "new",
      TaskVisible: false,
      task_name: "",
      selectedpreset: "",
      selectedsample: "",
      selectedplatform: "",
      platform: [
        { id: 0, name: "web" },
        { id: 1, name: "android" },
        { id: 2, name: "ios" },
      ],
      SampleVisible: false,
      sample_ad: "",
      sample_content: "",
      sample_name: "",
      sampleflag: "add",
      sample_id: "",
      PresetVisible: false,
      preset_actual: "",
      preset_name: "",
      presetflag: "add",
      preset_id: "",
      sampledata: [],
      presetdata: [],
      streamingtab: "preset",
      tasksdata: [],
      form: {
        // name: '',
        // region: '',
        // date1: '',
        // date2: '',
        delivery: false,
        type: [],
        resource: "",
        desc: "",
      },
      len: [],
      charts: [],
    };
  },

  mounted: function () {
    let parentDomain = window.location.hostname;
    document.domain = parentDomain;
    this.importsrc = config.hostdev + "/v1/streaming/uploadfile";
    this.loadpreset();
    this.loadsample();
    this.loadtasks();
    this.gettaskset();
    window.vue = this;
  },
  methods: {
    onSelectChange_tasks(selectedRowKeys) {
      console.log(selectedRowKeys);
      this.checkedtasks = selectedRowKeys;
    },
    onSelectChange(selectedRowKeys) {
      console.log(selectedRowKeys);
      this.checkedpresets = selectedRowKeys;
    },
    handleImport(info) {
      console.log(info);
      if (info.file.status !== "uploading") {
        console.log(info.file, info.fileList);
      }
      if (info.file.status === "done") {
        console.log(info.file.name);
        this.importpresetsucess(info.file, info.fileList[0]);
      } else if (info.file.status === "error") {
        this.$message.error(`${info.file.name} file upload failed.`);
      }
    },
    handleImport_task(info) {
      console.log(info);
      if (info.file.status !== "uploading") {
        console.log(info.file, info.fileList);
      }
      if (info.file.status === "done") {
        console.log(info.file.name);
        this.importtasksucess(info.file, info.fileList[0]);
      } else if (info.file.status === "error") {
        this.$message.error(`${info.file.name} file upload failed.`);
      }
    },

    runqrcode: function () {
      var parmasqrcode =
        this.runsets[this.selectedrunset]["start_id"].toString() +
        "+" +
        this.runsets[this.selectedrunset]["end_id"].toString() +
        "+" +
        this.runsets[this.selectedrunset]["params"].toString();
      parmasqrcode = parmasqrcode.replace(/\s*/g, "");
      console.log(
        config.hostdev +
          "/v1/streaming/simulation/runtaskset/qrcode/" +
          parmasqrcode
      );
      this.$message({
        dangerouslyUseHTMLString: true,
        showClose: true,
        duration: 0,
        message:
          "<img src=" +
          config.hostdev +
          "/v1/streaming/simulation/runtaskset/qrcode/" +
          parmasqrcode +
          ">",
      });
    },
    clickstreamingtab: function () {
      console.log(this.streamingtab);
      if (this.streamingtab == "tasks") {
        console.log("load");
        this.tasksdata = [];
        this.loadtasks();
      }
    },
    submitruntaskset: function () {
      if (this.runname == "") {
        this.$message("Please input name");
      } else if (this.runparams == "") {
        this.$message("Please input params");
      } else {
        var params0 = new URLSearchParams();
        console.log(this.runtaskid);
        console.log(this.tasksdata[0]);
        console.log(this.taskset[this.runtaskid]);
        console.log(this.runparams);
        params0.append("run_task_set_name", this.runname);
        params0.append("task_set", this.runtaskname);
        params0.append("start_id", this.tasksdata[0].id + 1);
        params0.append(
          "end_id",
          this.tasksdata[0].id +
            1 +
            this.taskset[this.runtaskid]["end_id"] -
            this.taskset[this.runtaskid]["start_id"]
        );
        params0.append("params", this.runparams);
        this.$axios
          .post(config.hostdev + "/v1/streaming/simulation/runtaskset", params0)
          .then(
            (response) => {
              var runsets = response.data;
            },
            (response) => {
              this.$message("fail to save run task set");
            }
          );
        for (
          var i = this.taskset[this.runtaskid]["start_id"];
          i < this.taskset[this.runtaskid]["end_id"] + 1;
          i++
        ) {
          this.$axios
            .get(
              config.hostdev + "/v1/streaming/simulation/task/" + i.toString()
            )
            .then(
              (response) => {
                var response_value = response.data["value"];
                var params = new URLSearchParams();
                params.append("task_name", response_value["task_name"]);
                params.append("preset_name", response_value["preset_name"]);
                params.append("sample_name", response_value["sample_name"]);
                params.append("platform_id", response_value["platform_id"]);
                params.append("overall_time", response_value["overall_time"]);
                params.append(
                  "bandwidth_preset",
                  response_value["bandwidth_preset"]
                );
                params.append(
                  "content_stream",
                  response_value["content_stream"]
                );
                params.append("ad_breaks", response_value["ad_breaks"]);
                this.$axios
                  .post(
                    config.hostdev + "/v1/streaming/simulation/task",
                    params
                  )
                  .then(
                    (response) => {
                      if (
                        JSON.parse(response.data)["status"] == "success" &&
                        i == this.taskset[this.runtaskid]["end_id"]
                      ) {
                        this.tasksdata = [];
                        this.loadtasks();
                      }
                    },
                    (response) => {
                      this.$message(JSON.parse(response.data)["message"]);
                    }
                  );
              },
              (response) => {
                this.$message("fail to get streaming data");
              }
            );
        }
        this.RunVisible = false;
      }
    },

    showsetsummary: function () {
      this.sessionSummaries = [];
      for (
        var i = this.runsets[this.selectedrunset]["start_id"];
        i < this.runsets[this.selectedrunset]["end_id"] + 1;
        i++
      ) {
        this.$axios
          .get(config.hostdev + "/v1/streaming/simulation/task/" + i.toString())
          .then(
            (response) => {
              var response_value = response.data["value"];
              console.log(response_value);
              this.generateSessionSummary(response_value);
            },
            (response) => {
              this.$message("fail to get streaming data");
            }
          );
      }
      var taskLink = `${config.hostdev}`;
      var st = 0;
      var sb = 0;
      var ab = 0;
      var bs = 0;
      var abl = 0;
      var rc = 0;
      var rt = 0;
      setTimeout(() => {
        for (var i = 0; i < this.sessionSummaries.length; i++) {
          st = st + this.sessionSummaries[i]["startup_time"];
          sb = sb + parseFloat(this.sessionSummaries[i]["startup_bitrate"]);
          ab = ab + parseFloat(this.sessionSummaries[i]["average_bitrate"]);
          bs = bs + this.sessionSummaries[i]["bitrate_switches"];
          abl = abl + parseFloat(this.sessionSummaries[i]["avg_buffer_length"]);
          rc = rc + this.sessionSummaries[i]["rebuffer_count"];
          rt = rt + this.sessionSummaries[i]["rebuffer_time"];
        }
        this.sessionSummaries.push({
          task_name: "Average",
          task_link: taskLink,
          startup_time: (st / this.sessionSummaries.length).toFixed(2),
          startup_bitrate: (sb / this.sessionSummaries.length).toFixed(2),
          average_bitrate: (ab / this.sessionSummaries.length).toFixed(2),
          bitrate_switches: (bs / this.sessionSummaries.length).toFixed(2),
          avg_buffer_length: (abl / this.sessionSummaries.length).toFixed(2),
          rebuffer_count: (rc / this.sessionSummaries.length).toFixed(2),
          rebuffer_time: (rt / this.sessionSummaries.length).toFixed(2),
        });
      }, 1200);
    },
    tasksummary: function (setname) {
      this.sessionSummaries = [];
      var params = new URLSearchParams();
      params.append("task_set", setname);
      this.$axios
        .post(
          config.hostdev + "/v1/streaming/simulation/selectruntaskset",
          params
        )
        .then(
          (response) => {
            this.runsets = JSON.parse(response.data)["value"];
            this.options = [];
            for (var i = 0; i < this.runsets.length; i++) {
              // var optionvalue=this.runsets[i]['start_id']+'_'+this.runsets[i]['end_id'];
              // console.log(optionvalue);
              this.options.push({
                value: i.toString(),
                label: this.runsets[i]["run_task_set_name"],
              });
            }
            this.RunTaskSetVisible = true;
          },
          (response) => {
            this.$message("fail to select task set");
          }
        );
    },
    runtask: function (runtaskid, runtaskname) {
      this.RunVisible = true;
      this.runtaskid = runtaskid;
      this.runtaskname = runtaskname;
      this.runname = "";
      this.runparams = "";
    },
    gettaskset: function () {
      this.$axios.get(config.hostdev + "/v1/streaming/simulation/taskset").then(
        (response) => {
          var sets = JSON.parse(response.data)["value"];
          for (var i = 0; i < sets.length; i++) {
            this.taskset.push({
              id: sets[i]["id"],
              rowid: i,
              name: sets[i]["set_name"],
              start_id: sets[i]["start_id"],
              end_id: sets[i]["end_id"],
            });
          }
          console.log(this.taskset);
        },
        (response) => {
          this.$message("fail to get task set");
        }
      );

      // this.taskset = [
      //   {
      //     id: 1,
      //     rowid: 1,
      //     name: "dsfdsfds",
      //     start_id: "dsfdsfdsf",
      //     end_id: "sdf",
      //   },
      // ];
    },
    submittaskset: function () {
      if (this.tasksetname == "") {
        this.$message("Please input task set name");
      } else if (this.setstartid == "") {
        this.$message("Please input start id");
      } else if (this.setendid == "") {
        this.$message("Please input end id");
      } else {
        var params = new URLSearchParams();
        params.append("set_name", this.tasksetname);
        params.append("start_id", this.setstartid);
        params.append("end_id", this.setendid);
        this.$axios
          .post(config.hostdev + "/v1/streaming/simulation/taskset", params)
          .then(
            (response) => {
              var sets = response.data;
              console.log(sets);
              this.AddTaskSetVisible = false;
              this.taskset = [];
              this.gettaskset();
            },
            (response) => {
              this.$message("fail to save task set");
            }
          );
      }
    },
    addtaskset: function () {
      this.AddTaskSetVisible = true;
    },

    selectalltask: function () {
      if (this.taskall == false) {
        // this.presetall=false;
        this.checkedtasks = [];
      } else {
        // this.presetall=true;
        for (var i = 0; i < this.tasksdata.length; i++) {
          this.checkedtasks.push(this.tasksdata[i].id);
        }
      }
    },
    selectallpreset: function () {
      if (this.presetall == false) {
        // this.presetall=false;
        this.checkedpresets = [];
      } else {
        // this.presetall=true;
        for (var i = 0; i < this.presetdata.length; i++) {
          this.checkedpresets.push(this.presetdata[i].id);
        }
      }
    },
    importtasksucess: function (file, filelist) {
      this.$axios.get(filelist.url).then(
        (response) => {
          var tasks = response.data;
          for (var i = 0; i < tasks.length; i++) {
            var postparams = new URLSearchParams();
            postparams.append("task_name", tasks[i]["task_name"]);
            postparams.append("preset_name", tasks[i]["preset_name"]);
            postparams.append("sample_name", tasks[i]["sample_name"]);
            postparams.append("platform_id", tasks[i]["platform_id"]);
            postparams.append("overall_time", tasks[i]["overall_time"]);
            if (tasks[i].hasOwnProperty("startup_time")) {
              postparams.append("startup_time", tasks[i]["startup_time"]);
            }
            postparams.append("bandwidth_preset", tasks[i]["bandwidth_preset"]);
            postparams.append("content_stream", tasks[i]["content_stream"]);
            postparams.append("ad_breaks", tasks[i]["ad_breaks"]);
            if (tasks[i].hasOwnProperty("network_throughput")) {
              postparams.append(
                "network_throughput",
                tasks[i]["network_throughput"]
              );
            }
            if (tasks[i].hasOwnProperty("bandwidth_estimation")) {
              postparams.append(
                "bandwidth_estimation",
                tasks[i]["bandwidth_estimation"]
              );
            }
            if (tasks[i].hasOwnProperty("actual_bandwidth")) {
              postparams.append(
                "actual_bandwidth",
                tasks[i]["actual_bandwidth"]
              );
            }
            if (tasks[i].hasOwnProperty("buffer_length")) {
              postparams.append("buffer_length", tasks[i]["buffer_length"]);
            }
            if (tasks[i].hasOwnProperty("layer_bitrate")) {
              postparams.append("layer_bitrate", tasks[i]["layer_bitrate"]);
            }
            if (tasks[i].hasOwnProperty("download_bitrate")) {
              postparams.append(
                "download_bitrate",
                tasks[i]["download_bitrate"]
              );
            }
            if (tasks[i].hasOwnProperty("player_event")) {
              postparams.append("player_event", tasks[i]["player_event"]);
            }
            if (tasks[i].hasOwnProperty("cpu_usage")) {
              postparams.append("cpu_usage", tasks[i]["cpu_usage"]);
            }
            if (tasks[i].hasOwnProperty("mem_usage")) {
              postparams.append("mem_usage", tasks[i]["mem_usage"]);
            }
            this.$axios
              .post(
                config.hostdev + "/v1/streaming/simulation/task",
                postparams
              )
              .then(
                (response) => {
                  if (JSON.parse(response.data)["status"] == "success") {
                    console.log("import task");
                  } else {
                    this.$message(JSON.parse(response.data)["message"]);
                  }
                },
                (response) => {
                  this.$message("fail to import task");
                }
              );
          }
          this.tasksdata = [];
          this.loadtasks();
        },
        (response) => {
          this.$message("fail to get file");
        }
      );
    },

    importpresetsucess: function (file, filelist) {
      // console.log(filelist.raw);
      this.$axios.get(filelist.url).then(
        (response) => {
          var presets = response.data;
          for (var i = 0; i < presets.length; i++) {
            var postparams = new URLSearchParams();
            postparams.append("preset_name", presets[i]["preset_name"]);
            postparams.append(
              "bandwidth_preset",
              presets[i]["bandwidth_preset"]
            );
            this.$axios
              .post(
                config.hostdev + "/v1/streaming/bandwidth/preset",
                postparams
              )
              .then(
                (response) => {
                  if (JSON.parse(response.data)["status"] == "success") {
                    console.log("import preset");
                    this.presetdata = [];
                    this.loadpreset();
                  } else {
                    this.$message(JSON.parse(response.data)["message"]);
                  }
                },
                (response) => {
                  this.$message("fail to import task");
                }
              );
          }
        },
        (response) => {
          this.$message("fail to get file");
        }
      );
    },

    previewpreset: function () {
      this.$axios
        .get(
          config.hostdev +
            "/v1/streaming/bandwidth/preset/" +
            this.preset_id.toString()
        )
        .then(
          (response) => {
            var preset = JSON.parse(response.data)["value"];
            this.previewname = preset["preset_name"];
            var ab = JSON.parse(preset["bandwidth_preset"]);
            var actual_bandwidth = [];
            var ab_y = [];
            var last_ab = ab[0]["value"];
            var xMax = ab[0]["time"];
            actual_bandwidth.push([0, last_ab]);
            for (var i = 0; i < ab.length; i++) {
              actual_bandwidth.push([xMax - 0.01, last_ab]);
              actual_bandwidth.push([xMax, ab[i]["value"]]);
              if (i != ab.length - 1) {
                xMax += ab[i + 1]["time"];
              }
              ab_y.push(ab[i]["value"]);
              last_ab = ab[i]["value"];
            }
            actual_bandwidth.push([
              xMax + ab[ab.length - 1]["time"],
              ab[ab.length - 1]["value"],
            ]);

            var maxab = Math.max.apply(Math, ab_y);
            var y0Max = Math.max(maxab);
            const actualBandwidthSeries = {
              name: "Actual Bandwidth",
              type: "line",
              data: actual_bandwidth,
              itemStyle: {
                normal: {
                  color: "rgba(227,74,111,1)",
                },
              },
              symbol: "none",
            };
            var option1 = {
              tooltip: {
                trigger: "axis",
                showDelay: 0, // 显示延迟，添加显示延迟可以避免频繁切换，单位ms
              },
              toolbox: {
                show: false,
              },
              dataZoom: {
                show: true,
                realtime: true,
                start: 0,
                end: 100,
                y: 390,
              },
              grid: {
                width: "700px",
                height: "300px",
              },
              xAxis: [
                {
                  // type:'category',
                  type: "value",
                  // min: 0,
                  // max: xMax + 10000,
                },
              ],
              yAxis: [
                {
                  type: "value",
                  postion: "left",
                  min: -(y0Max / 20),
                  max: y0Max + 1000,
                  axisLabel: {
                    formatter: "{value} kbps",
                  },
                },
              ],
              series: actualBandwidthSeries,
            };
            setTimeout(() => {
              var bitrateechart = this.$echarts.init(
                document.getElementById("previewid")
              );
              bitrateechart.setOption(option1);
            }, 500);
            this.PreviewVisible = true;
          },
          (response) => {
            this.$message("fail to preview preset");
          }
        );
    },

    savejson: function (content, filename) {
      var a = document.createElement("a");
      a.setAttribute(
        "href",
        "data:text/plain;charset=utf-u," + encodeURIComponent(content)
      );
      a.setAttribute("download", filename);
      a.click();
    },
    exporttask: function () {
      var jsonobj = [];
      var tasksid = "";
      for (var i = 0; i < this.checkedtasks.length; i++) {
        tasksid += this.checkedtasks[i].toString();
        if (i != this.checkedtasks.length - 1) {
          tasksid += ",";
        }
      }
      var params = new URLSearchParams();
      params.append("task_id", tasksid);
      this.$axios
        .post(config.hostdev + "/v1/streaming/simulation/exporttasks", params)
        .then(
          (response) => {
            var task = response.data;
            this.savejson(JSON.stringify(task), "task.json");
          },
          (response) => {
            this.$message("fail to export task");
          }
        );
    },

    exportpreset: function () {
      var jsonobj = [];
      var presetsid = "";
      for (var i = 0; i < this.checkedpresets.length; i++) {
        presetsid += this.checkedpresets[i].toString();
        if (i != this.checkedpresets.length - 1) {
          presetsid += ",";
        }
      }
      var params = new URLSearchParams();
      params.append("preset_id", presetsid);
      this.$axios
        .post(config.hostdev + "/v1/streaming/simulation/exportpresets", params)
        .then(
          (response) => {
            var preset = response.data;
            this.savejson(JSON.stringify(preset), "preset.json");
          },
          (response) => {
            this.$message("fail to export preset");
          }
        );
    },

    visualizetasks: function () {
      let chain = Promise.resolve();
      this.sessionSummaries = [];
      this.checkedtasks.forEach((taskId) => {
        chain = chain
          .catch((e) => {})
          .then(() => {
            return this.drawbitchart(taskId);
          });
      });
      var taskLink = `${config.hostdev}`;
      var st = 0;
      var sb = 0;
      var ab = 0;
      var bs = 0;
      var abl = 0;
      var rc = 0;
      var rt = 0;
      setTimeout(() => {
        for (var i = 0; i < this.sessionSummaries.length; i++) {
          st = st + this.sessionSummaries[i]["startup_time"];
          sb = sb + parseFloat(this.sessionSummaries[i]["startup_bitrate"]);
          ab = ab + parseFloat(this.sessionSummaries[i]["average_bitrate"]);
          bs = bs + this.sessionSummaries[i]["bitrate_switches"];
          abl = abl + parseFloat(this.sessionSummaries[i]["avg_buffer_length"]);
          rc = rc + this.sessionSummaries[i]["rebuffer_count"];
          rt = rt + this.sessionSummaries[i]["rebuffer_time"];
        }
        this.sessionSummaries.push({
          task_name: "Average",
          task_link: taskLink,
          startup_time: (st / this.sessionSummaries.length).toFixed(2),
          startup_bitrate: (sb / this.sessionSummaries.length).toFixed(2),
          average_bitrate: (ab / this.sessionSummaries.length).toFixed(2),
          bitrate_switches: (bs / this.sessionSummaries.length).toFixed(2),
          avg_buffer_length: (abl / this.sessionSummaries.length).toFixed(2),
          rebuffer_count: (rc / this.sessionSummaries.length).toFixed(2),
          rebuffer_time: (rt / this.sessionSummaries.length).toFixed(2),
        });
      }, 1000);
    },
    drawsinglechart: function (singletaskId) {
      this.checkedtasks = [];
      this.checkedtasks.push(singletaskId);
      this.sessionSummaries = [];
      this.drawbitchart(singletaskId);
    },
    addpreset: function () {
      this.PresetVisible = true;
      this.preset_actual = "";
      this.preset_name = "";
      this.presetflag = "add";
    },
    addsample: function () {
      this.SampleVisible = true;
      this.sample_ad = "";
      this.sample_content = "";
      this.sample_name = "";
    },
    submitpreset: function () {
      var params = new URLSearchParams();
      params.append("bandwidth_preset", this.preset_actual);
      params.append("preset_name", this.preset_name);
      if (this.presetflag == "add") {
        this.$axios
          .post(config.hostdev + "/v1/streaming/bandwidth/preset", params)
          .then(
            (response) => {
              if (JSON.parse(response.data)["status"] == "success") {
                this.presetdata = [];
                this.loadpreset();
                this.PresetVisible = false;
              } else {
                this.$message(JSON.parse(response.data)["message"]);
              }
            },
            (response) => {
              this.$message("fail to add preset");
            }
          );
      } else {
        params.append("id", this.preset_id);
        this.$axios
          .put(config.hostdev + "/v1/streaming/bandwidth/preset", params)
          .then(
            (response) => {
              if (JSON.parse(response.data)["status"] == "success") {
                this.$message({ message: "edit sucessfully", type: "success" });
                this.presetdata = [];
                this.loadpreset();
                this.PresetVisible = false;
                this.presetflag = "add";
              } else {
                this.$message(JSON.parse(response.data)["message"]);
              }
            },
            (response) => {
              this.$message("fail to edit preset");
            }
          );
      }
    },
    deletepreset: function (presetid) {
      var params = new URLSearchParams();
      console.log(presetid);
      params.append("id", presetid);
      this.$axios
        .delete(config.hostdev + "/v1/streaming/bandwidth/preset", {
          data: params,
        })
        .then(
          (response) => {
            if (JSON.parse(response.data)["status"] == "success") {
              this.presetdata = [];
              this.loadpreset();
            } else {
              this.$message(JSON.parse(response.data)["message"]);
            }
          },
          (response) => {
            this.$message("fail to delete preset");
          }
        );
    },
    editpreset: function (id, actual_bandwidth, name) {
      this.preset_actual = actual_bandwidth;
      this.preset_name = name;
      this.PresetVisible = true;
      this.presetflag = "edit";
      this.preset_id = id;
    },
    submitsample: function () {
      var params = new URLSearchParams();
      params.append("ad_breaks", this.sample_ad);
      params.append("content_stream", this.sample_content);
      params.append("sample_name", this.sample_name);
      if (this.sampleflag == "add") {
        this.$axios
          .post(config.hostdev + "/v1/streaming/simulation/sample", params)
          .then(
            (response) => {
              if (JSON.parse(response.data)["status"] == "success") {
                this.sampledata = [];
                this.loadsample();
                this.SampleVisible = false;
              } else {
                this.$message(JSON.parse(response.data)["message"]);
              }
            },
            (response) => {
              this.$message("fail to add sample");
            }
          );
      } else {
        params.append("id", this.sample_id);
        this.$axios
          .put(config.hostdev + "/v1/streaming/simulation/sample", params)
          .then(
            (response) => {
              if (JSON.parse(response.data)["status"] == "success") {
                this.$message({ message: "edit sucessfully", type: "success" });
                this.sampledata = [];
                this.loadsample();
                this.SampleVisible = false;
                this.sampleflag = "add";
              } else {
                this.$message(JSON.parse(response.data)["message"]);
              }
            },
            (response) => {
              this.$message("fail to edit sample");
            }
          );
      }
    },
    deletesample: function (sampleid) {
      var params = new URLSearchParams();
      params.append("id", sampleid);
      this.$axios
        .delete(config.hostdev + "/v1/streaming/simulation/sample", {
          data: params,
        })
        .then(
          (response) => {
            if (JSON.parse(response.data)["status"] == "success") {
              this.sampledata = [];
              this.loadsample();
            } else {
              this.$message(JSON.parse(response.data)["message"]);
            }
          },
          (response) => {
            this.$message("fail to delete sample");
          }
        );
    },
    editsample: function (id, ad_breaks, content_stream, name) {
      this.sample_id = id;
      this.sample_name = name;
      this.sample_ad = ad_breaks;
      this.sample_content = content_stream;
      this.SampleVisible = true;
      this.sampleflag = "edit";
    },
    loadpreset: function () {
      this.$axios.get(config.hostdev + "/v1/streaming/bandwidth/preset").then(
        (response) => {
          var response_value = JSON.parse(response.data)["value"];
          for (var i = 0; i < response_value.length; i++) {
            this.presetdata.push({
              id: response_value[i]["id"],
              name: response_value[i]["preset_name"],
              actual_bandwidth: response_value[i]["bandwidth_preset"],
            });
          }
        },
        (response) => {
          this.$message("fail to load presets");
        }
      );
      // this.presetdata = [
      //   {
      //     id: "aaaaaaaa",
      //     name: "nameeeeeeeeeeee",
      //     actual_bandwidth: "bandwidthhhhhh",
      //   },
      //   {
      //     id: "bbbbbbbb",
      //     name: "nameeeeeeeeeeee",
      //     actual_bandwidth: "bandwidthhhhhh",
      //   },
      //   {
      //     id: "ccccccccccccccc",
      //     name: "nameeeeeeeeeeee",
      //     actual_bandwidth: "bandwidthhhhhh",
      //   },
      // ];
    },

    loadsample: function () {
      this.$axios.get(config.hostdev + "/v1/streaming/simulation/sample").then(
        (response) => {
          var response_value = JSON.parse(response.data)["value"];
          for (var i = 0; i < response_value.length; i++) {
            this.sampledata.push({
              id: response_value[i]["id"],
              name: response_value[i]["sample_name"],
              content_stream: response_value[i]["content_stream"],
              ad_breaks: response_value[i]["ad_breaks"],
            });
          }
        },
        (response) => {
          this.$message("fail to load presets");
        }
      );
    },

    deletetask: function (id) {
      var params = new URLSearchParams();
      params.append("id", id);
      this.$axios
        .delete(config.hostdev + "/v1/streaming/simulation/task", {
          data: params,
        })
        .then(
          (response) => {
            if (JSON.parse(response.data)["status"] == "success") {
              this.tasksdata = [];
              this.loadtasks();
            } else {
              this.$message(JSON.parse(response.data)["message"]);
            }
          },
          (response) => {
            this.$message("fail to delete task");
          }
        );
    },
    edittask: function (id, name, preset, sample, platform) {
      this.edittaskid = id;
      this.tasksubmitway = "edit";
      this.task_name = name;
      this.selectedpreset = parseInt(preset);
      this.selectedsample = parseInt(sample);
      this.selectedplatform = platform;
      this.TaskVisible = true;
    },
    duplicatetask: function (preset, sample, platform) {
      this.tasksubmitway = "new";
      this.selectedpreset = parseInt(preset);
      this.selectedsample = parseInt(sample);
      this.selectedplatform = platform;
      this.TaskVisible = true;
    },
    showqr: function (id) {
      this.$message({
        dangerouslyUseHTMLString: true,
        showClose: true,
        duration: 0,
        message:
          "<img src=" +
          config.hostdev +
          "/v1/streaming/simulation/qrcode/" +
          id.toString() +
          ">",
      });
      // this.$axios.get(config.hostdev+'/v1/streaming/simulation/qrcode/'+id.toString()).then(response=>{

      // },response=>{
      //     this.$message('fail to load QR code');
      // });
    },
    submittask: function () {
      var params = new URLSearchParams();
      params.append("task_name", this.task_name);
      params.append("platform_id", this.selectedplatform);
      params.append("preset_name", this.selectedpreset);
      params.append("sample_name", this.selectedsample);
      var overall_time = 0;
      for (var i = 0; i < this.presetdata.length; i++) {
        if (this.presetdata[i]["id"] == this.selectedpreset) {
          for (
            var j = 0;
            j < JSON.parse(this.presetdata[i]["actual_bandwidth"]).length;
            j++
          ) {
            overall_time =
              overall_time +
              JSON.parse(this.presetdata[i]["actual_bandwidth"])[j]["time"];
          }
          params.append("overall_time", overall_time);
          params.append(
            "bandwidth_preset",
            this.presetdata[i]["actual_bandwidth"]
          );
          console.log(overall_time);
          break;
        }
      }
      for (var i = 0; i < this.sampledata.length; i++) {
        if (this.sampledata[i]["id"] == this.selectedsample) {
          params.append("content_stream", this.sampledata[i]["content_stream"]);
          params.append("ad_breaks", this.sampledata[i]["ad_breaks"]);
          console.log(this.sampledata[i]["content_stream"]);
          console.log(this.sampledata[i]["ad_breaks"]);
          break;
        }
      }
      if (this.tasksubmitway == "new") {
        this.$axios
          .post(config.hostdev + "/v1/streaming/simulation/task", params)
          .then(
            (response) => {
              if (JSON.parse(response.data)["status"] == "success") {
                this.tasksdata = [];
                this.loadtasks();
                this.TaskVisible = false;
              } else {
                this.$message(JSON.parse(response.data)["message"]);
              }
            },
            (response) => {
              this.$message("fail to add task");
            }
          );
      } else {
        params.append("id", this.edittaskid);
        this.$axios
          .put(config.hostdev + "/v1/streaming/simulation/task", params)
          .then(
            (response) => {
              if (JSON.parse(response.data)["status"] == "success") {
                this.tasksdata = [];
                this.loadtasks();
                this.TaskVisible = false;
              } else {
                this.$message(JSON.parse(response.data)["message"]);
              }
            },
            (response) => {
              this.$message("fail to edit task");
            }
          );
      }
    },
    addtask: function () {
      this.tasksubmitway = "new";
      this.task_name = "";
      this.selectedpreset = "";
      this.selectedsample = "";
      this.selectedplatform = "";
      this.TaskVisible = true;
    },
    loadtasks: function () {
      this.$axios.get(config.hostdev + "/v1/streaming/simulation/task").then(
        (response) => {
          var response_value = JSON.parse(response.data)["value"];
          for (var i = response_value.length - 1; i >= 0; i--) {
            this.tasksdata.push({
              id: response_value[i]["id"],
              name: response_value[i]["task_name"],
              preset_name: response_value[i]["preset_name"],
              sample_name: response_value[i]["sample_name"],
              platform_id: response_value[i]["platform_id"],
              overall_time: response_value[i]["overall_time"],
              content_stream: response_value[i]["content_stream"],
            });
          }
        },
        (response) => {
          this.$message("fail to load tasks");
        }
      );
      // this.tasksdata = [
      //   {
      //     id: 1,
      //     name: "namea",
      //     preset_name: "sdf",
      //     sample_name: "abacsdf",
      //     platform_id: 1,
      //     overall_time: "123123",
      //     content_stream: "dsfdsf",
      //   },
      //   {
      //     id: 2,
      //     name: "namea",
      //     preset_name: "sdf",
      //     sample_name: "abacsdf",
      //     platform_id: 2,
      //     overall_time: "123123",
      //     content_stream: "dsfdsf",
      //   },
      // ];
    },

    generateSessionSummary: function (response_value) {
      //var be=JSON.parse(response_value['bandwidth_estimation']);
      //var ab=JSON.parse(response_value['actual_bandwidth']);
      var vl = JSON.parse(response_value["layer_bitrate"]);
      var bl = JSON.parse(response_value["buffer_length"]);
      // var m=JSON.parse(response_value['mem_usage']);
      // var c=JSON.parse(response_value['cpu_usage']);
      var p = JSON.parse(response_value["player_event"]);
      var startupTime = JSON.parse(response_value["startup_time"]);
      var startupBitrate = 0;
      var bitrateSum = 0;
      var bitrateSwitches = 0;
      var lastBitrate = -1;
      var lastTime = 0;
      var totalTime = 0;
      for (let i = 0; i < vl.length; i++) {
        if (startupBitrate == 0 && vl[i].value > 0) {
          startupBitrate = vl[i].value;
        }
        if (vl[i].value != lastBitrate) {
          if (lastBitrate != -1) {
            bitrateSwitches += 1;
          }
          lastBitrate = vl[i].value;
        }
        bitrateSum += vl[i].value * (vl[i].time - lastTime);
        totalTime += vl[i].time - lastTime;
        lastTime = vl[i].time;
      }

      var bufferLengthSum = 0;
      for (let i = 0; i < bl.length; i++) {
        bufferLengthSum += parseInt(bl[i].value);
      }
      var rebufferCount = 0;
      var rebufferTime = 0;
      var lastPlayerEvent = "";
      lastTime = 0;
      var curRebufferTime = 0;
      for (let i = 0; i < p.length; i++) {
        if (p[i].value == "playing") {
          if (curRebufferTime > 0) {
            curRebufferTime = 0;
          }
        } else if (p[i].value == "rebuffering") {
          if (lastPlayerEvent != "rebuffering") {
            rebufferCount += 1;
            curRebufferTime = 0;
          }
          if (i < p.length) {
            rebufferTime += p[i + 1].time - p[i].time;
            curRebufferTime += p[i + 1].time - p[i].time;
          }
        }
        lastPlayerEvent = p[i].value;
        lastTime = p[i].time;
      }
      const taskLink = `${config.hostdev}/?menu=streaming&tab=task&taskId=${response_value["id"]}`;
      this.sessionSummaries.push({
        task_name: response_value["task_name"],
        task_link: taskLink,
        startup_time: startupTime,
        startup_bitrate: startupBitrate,
        average_bitrate: (bitrateSum / totalTime).toFixed(2),
        bitrate_switches: bitrateSwitches,
        avg_buffer_length: (bufferLengthSum / bl.length).toFixed(2),
        rebuffer_count: rebufferCount,
        rebuffer_time: rebufferTime,
      });
    },

    showsummary: function () {
      this.sessionSummaries = [];
      for (var i = 0; i < this.checkedtasks.length; i++) {
        this.$axios
          .get(
            config.hostdev +
              "/v1/streaming/simulation/task/" +
              this.checkedtasks[i].toString()
          )
          .then(
            (response) => {
              var response_value = response.data["value"];
              console.log(response_value);
              this.generateSessionSummary(response_value);
            },
            (response) => {
              this.$message("fail to get streaming data");
            }
          );
      }
      var taskLink = `${config.hostdev}`;
      var st = 0;
      var sb = 0;
      var ab = 0;
      var bs = 0;
      var abl = 0;
      var rc = 0;
      var rt = 0;
      setTimeout(() => {
        for (var i = 0; i < this.sessionSummaries.length; i++) {
          st = st + this.sessionSummaries[i]["startup_time"];
          sb = sb + this.sessionSummaries[i]["startup_bitrate"];
          ab = ab + parseFloat(this.sessionSummaries[i]["average_bitrate"]);
          bs = bs + this.sessionSummaries[i]["bitrate_switches"];
          abl = abl + parseFloat(this.sessionSummaries[i]["avg_buffer_length"]);
          rc = rc + this.sessionSummaries[i]["rebuffer_count"];
          rt = rt + this.sessionSummaries[i]["rebuffer_time"];
        }
        this.sessionSummaries.push({
          task_name: "Average",
          task_link: taskLink,
          startup_time: (st / this.sessionSummaries.length).toFixed(2),
          startup_bitrate: (sb / this.sessionSummaries.length).toFixed(2),
          average_bitrate: (ab / this.sessionSummaries.length).toFixed(2),
          bitrate_switches: (bs / this.sessionSummaries.length).toFixed(2),
          avg_buffer_length: (abl / this.sessionSummaries.length).toFixed(2),
          rebuffer_count: (rc / this.sessionSummaries.length).toFixed(2),
          rebuffer_time: (rt / this.sessionSummaries.length).toFixed(2),
        });
        this.SummaryVisible = true;
      }, 1000);
    },

    drawbitchart: function (id) {
      return this.$axios
        .get(config.hostdev + "/v1/streaming/simulation/task/" + id.toString())
        .then(
          (response) => {
            var infostring = "";
            var response_value = response.data["value"];
            const chartId = "echart" + this.sessionSummaries.length;
            var be = JSON.parse(response_value["bandwidth_estimation"]);
            var ab = JSON.parse(response_value["actual_bandwidth"]);
            var vl = JSON.parse(response_value["layer_bitrate"]);
            var bl = JSON.parse(response_value["buffer_length"]);
            var m = JSON.parse(response_value["mem_usage"]);
            var c = JSON.parse(response_value["cpu_usage"]);
            var p = JSON.parse(response_value["player_event"]);
            var bp = JSON.parse(response_value["bandwidth_preset"]);
            var db = JSON.parse(response_value["download_bitrate"]);
            // var r=JSON.parse(response_value['player_event']);
            // });
            // this.$axios.get(config.hostdev+'/streamingdata').then(response=>{
            // var be=response.data['bandwidth_estimation'];
            // var ab=response.data['actual_bandwidth'];
            // var vl=response.data['video_layer'];
            // var bl=response.data['buffer_length'];
            // var m=response.data['memory'];
            // var c=response.data['cpu'];
            // var p=response.data['playing'];
            // var r=response.data['rebuffering'];
            var bandwidth_preset = [];
            var bandwidth_estimation = [];
            var actual_bandwidth = [];
            var video_layer = [];
            var buffer_length = [];
            var memory = [];
            var cpu = [];
            var playing = [];
            var rebuffering = [];
            var bp_y = [];
            var bl_y = [];
            var be_y = [];
            var ab_y = [];
            var vl_y = [];
            var m_y = [];
            var c_y = [];
            var download_bitrate = [];

            if (bp == null || bp == []) {
              infostring = infostring + "no data in bandwidth_preset" + "\n";
            }
            if (be == null || be == []) {
              infostring =
                infostring + "no data in bandwidth_estimation" + "\n";
            } else {
              var last_be = be[0]["value"];
            }
            if (ab == null || ab == []) {
              infostring = infostring + ", actual_bandwidth" + "\n";
            } else {
              var last_ab = ab[0]["value"];
            }
            if (vl == null || vl == []) {
              infostring = infostring + ",layer_bitrate" + "\n";
            } else {
              var last_vl = vl[0]["value"];
            }
            if (bl == null || bl == []) {
              infostring = infostring + ",buffer_length" + "\n";
            }
            if (m == null || m == []) {
              infostring = infostring + ",mem_usage" + "\n";
            }
            if (c == null || c == []) {
              infostring = infostring + ",cpu_usage" + "\n";
            }
            if (p == null || p == []) {
              infostring = infostring + ",player_event" + "\n";
            } else {
              var last_p = 0;
              var last_r = 0;
              var now_p = 0;
              var now_r = 0;
              if (p[0]["value"] == "playing") {
                now_p = 1;
                now_r = 0;
                last_p = 1;
                last_r = 0;
              } else if (p[0]["value"] == "rebuffering") {
                now_p = 0;
                now_r = 1;
                last_p = 0;
                last_r = 1;
              } else {
                now_p = 0;
                now_r = 0;
                last_p = 0;
                last_r = 0;
              }
            }
            if (infostring != "") {
              this.$alert(infostring, "Alert", {
                confirmButtonText: "OK",
              });
            } else {
              var timeSum = 0;
              let xMax = 0;
              for (var i = 0; i < bp.length; i++) {
                bp_y.push(bp[i]["value"]);
                bandwidth_preset.push([timeSum, bp[i]["value"]]);
                timeSum += bp[i]["time"];
                bandwidth_preset.push([timeSum, bp[i]["value"]]);
                xMax = Math.max(xMax, timeSum);
              }
              let downloadBitrateSeriesType = "scatter";
              const successLineStyle = {
                color: "#3d9970",
                opacity: 0.5,
                width: 2,
              };
              const cancelLineStyle = {
                color: "#ffdc00",
                opacity: 0.5,
                width: 2,
              };
              const errorLineStyle = {
                color: "#ff4136",
                opacity: 0.5,
                width: 4,
              };
              for (var i = 0; i < db.length; i++) {
                const val = db[i]["value"];
                if (isNaN(parseInt(val))) {
                  downloadBitrateSeriesType = "lines";
                  const j = JSON.parse(val);
                  let style;
                  if (j.endType == "success") {
                    style = successLineStyle;
                  } else if (j.endType == "cancel") {
                    style = cancelLineStyle;
                  } else if (j.endType == "error") {
                    style = errorLineStyle;
                  }
                  download_bitrate.push({
                    coords: [
                      [j.startTime, j.bitrate],
                      [j.endTime, j.bitrate],
                    ],
                    lineStyle: style,
                  });
                } else {
                  downloadBitrateSeriesType = "scatter";
                  download_bitrate.push([db[i]["time"], val]);
                }
              }
              for (var i = 0; i < be.length; i++) {
                // if(last_be==be[i]['value']){
                //     bandwidth_estimation.push([be[i]['time'],be[i]['value']]);
                // }
                // else{
                //     bandwidth_estimation.push([be[i]['time']-0.01,last_be]);
                //     bandwidth_estimation.push([be[i]['time'],be[i]['value']]);
                // }
                // if(last_ab==ab[i]['value']){
                //     actual_bandwidth.push([ab[i]['time'],ab[i]['value']]);
                // }
                // else{
                //     actual_bandwidth.push([ab[i]['time']-0.01,last_ab]);
                //     actual_bandwidth.push([ab[i]['time'],ab[i]['value']]);
                // }
                // if(last_vl==vl[i]['value']){
                //     video_layer.push([vl[i]['time'],vl[i]['value']]);
                // }
                // else{
                //     video_layer.push([vl[i]['time']-0.01,last_vl]);
                //     video_layer.push([vl[i]['time'],vl[i]['value']]);
                // }
                if (
                  last_be != be[i]["value"] ||
                  last_ab != ab[i]["value"] ||
                  last_vl != vl[i]["value"]
                ) {
                  bandwidth_estimation.push([be[i]["time"] - 0.01, last_be]);
                  bandwidth_estimation.push([be[i]["time"], be[i]["value"]]);
                  actual_bandwidth.push([ab[i]["time"] - 0.01, last_ab]);
                  actual_bandwidth.push([ab[i]["time"], ab[i]["value"]]);
                  video_layer.push([vl[i]["time"] - 0.01, last_vl]);
                  video_layer.push([vl[i]["time"], vl[i]["value"]]);
                } else {
                  bandwidth_estimation.push([be[i]["time"], be[i]["value"]]);
                  actual_bandwidth.push([ab[i]["time"], ab[i]["value"]]);
                  video_layer.push([vl[i]["time"], vl[i]["value"]]);
                }
                if (p[i]["value"] == "playing") {
                  now_p = 1;
                  now_r = 0;
                } else if (p[i]["value"] == "rebuffering") {
                  now_p = 0;
                  now_r = 1;
                } else {
                  now_p = 0;
                  now_r = 0;
                }
                if (last_p != now_p || last_r != now_r) {
                  playing.push([p[i]["time"] - 0.01, -last_p]);
                  playing.push([p[i]["time"], -now_p]);
                  rebuffering.push([p[i]["time"] - 0.01, -last_r]);
                  rebuffering.push([p[i]["time"], -now_r]);
                } else {
                  playing.push([p[i]["time"], -now_p]);
                  rebuffering.push([p[i]["time"], -now_r]);
                }
                last_be = be[i]["value"];
                last_ab = ab[i]["value"];
                last_vl = vl[i]["value"];
                last_p = now_p;
                last_r = now_r;
                bl_y.push(bl[i]["value"]);
                be_y.push(be[i]["value"]);
                ab_y.push(ab[i]["value"]);
                vl_y.push(vl[i]["value"]);
                m_y.push(m[i]["value"]);
                c_y.push(c[i]["value"]);
                buffer_length.push([bl[i]["time"], bl[i]["value"]]);
                memory.push([m[i]["time"], m[i]["value"]]);
                cpu.push([c[i]["time"], c[i]["value"]]);
              }
              var maxbp = Math.max.apply(Math, bp_y);
              var maxbe = Math.max.apply(Math, be_y);
              var maxab = Math.max.apply(Math, ab_y);
              var maxvl = Math.max.apply(Math, vl_y);
              var y0Max = Math.max(maxbp, maxbe, maxab, maxvl);
              var min1 = -Math.max.apply(Math, bl_y) / 11;
              min1 = Math.round(min1 * 10) / 10;
              var maxm = Math.max.apply(Math, m_y);
              var maxc = Math.max.apply(Math, c_y);
              var min2 = -Math.max(maxm, maxc) / 11;
              min2 = Math.round(min2 * 10) / 10;
              const bandwidthPresetSeries = {
                name: "Bandwidth Preset",
                type: "line",
                data: bandwidth_preset,
                itemStyle: {
                  normal: {
                    color: "rgba(13,100,100,1)",
                  },
                },
                symbol: "none",
              };
              const bandwidthEstimationSeries = {
                name: "Bandwidth Estimation",
                type: "line",
                data: bandwidth_estimation,
                itemStyle: {
                  normal: {
                    color: "rgba(48,228,222,1)",
                  },
                },
                symbol: "none",
              };
              const actualBandwidthSeries = {
                name: "Actual Bandwidth",
                type: "line",
                data: actual_bandwidth,
                itemStyle: {
                  normal: {
                    color: "rgba(227,74,111,1)",
                  },
                },
                symbol: "none",
              };
              let downloadBitrateSeries;
              if (downloadBitrateSeriesType == "scatter") {
                downloadBitrateSeries = {
                  name: "Download Bitrate",
                  type: downloadBitrateSeriesType,
                  data: download_bitrate,
                  itemStyle: {
                    normal: {
                      color: "rgba(182, 162, 222, 1)",
                    },
                  },
                  symbol: "rectangle",
                  symbolSize: 4,
                };
              } else {
                downloadBitrateSeries = {
                  name: "Download Bitrate",
                  type: downloadBitrateSeriesType,
                  coordinateSystem: "cartesian2d",
                  data: download_bitrate,
                  itemStyle: {
                    normal: {
                      color: "rgba(182, 162, 222, .6)",
                      width: 3,
                    },
                  },
                  symbol: ["triangle", "circle"],
                  symbolSize: 6,
                };
              }
              const videoLayerSeries = {
                name: "Video Layer",
                type: "line",
                data: video_layer,
                itemStyle: {
                  normal: {
                    color: "rgba(244,192,152,1)",
                  },
                },
                symbol: "none",
              };
              const bufferLengthSeries = {
                name: "Buffer Length",
                type: "line",
                yAxisIndex: 1,
                itemStyle: {
                  normal: {
                    color: "rgba(13,19,38,1)",
                    lineStyle: {
                      type: "dot",
                    },
                  },
                },
                data: buffer_length,
                symbol: "none",
              };
              const memorySeries = {
                name: "Memory",
                type: "line",
                yAxisIndex: 2,
                data: memory,
                itemStyle: {
                  normal: {
                    color: "rgba(92,167,186,0.6)",
                    lineStyle: {
                      width: 1,
                    },
                  },
                },
                symbol: "none",
              };
              const cpuSeries = {
                name: "CPU",
                type: "line",
                yAxisIndex: 2,
                data: cpu,
                itemStyle: {
                  normal: {
                    color: "rgba(0,90,171,0.6)",
                    lineStyle: {
                      width: 1,
                    },
                  },
                },
                symbol: "none",
              };
              const PlayingSeries = {
                name: "Playing",
                type: "line",
                symbol: "none",
                yAxisIndex: 3,
                data: playing,
                itemStyle: {
                  normal: {
                    color: "rgba(174,221,129,1)",
                    areaStyle: {
                      type: "default",
                    },
                  },
                },
              };
              const RebufferingSeries = {
                name: "Rebuffering",
                type: "line",
                symbol: "none",
                yAxisIndex: 3,
                data: rebuffering,
                itemStyle: {
                  normal: {
                    color: "rgba(205,164,158,1)",
                    areaStyle: {
                      type: "default",
                    },
                  },
                },
              };
              const series = [
                bandwidthPresetSeries,
                bandwidthEstimationSeries,
                actualBandwidthSeries,
                downloadBitrateSeries,
                videoLayerSeries,
                bufferLengthSeries,
                memorySeries,
                cpuSeries,
                PlayingSeries,
                RebufferingSeries,
              ];
              var option1 = {
                tooltip: {
                  trigger: "axis",
                  showDelay: 0, // 显示延迟，添加显示延迟可以避免频繁切换，单位ms
                },
                legend: {
                  data: [
                    "Bandwidth Preset",
                    "Bandwidth Estimation",
                    "Actual Bandwidth",
                    "Download Bitrate",
                    "Video Layer",
                    "Buffer Length",
                    "Memory",
                    "CPU",
                    "Playing",
                    "Rebuffering",
                  ],
                  //itemGap:10
                  itemWidth: 10,
                  selected: {
                    "Bandwidth Preset": true,
                    "Bandwidth Estimation": true,
                    "Actual Bandwidth": true,
                    "Download Bitrate": true,
                    "Video Layer": true,
                    "Buffer Length": true,
                    Memory: false,
                    CPU: false,
                    Playing: false,
                    Rebuffering: true,
                  },
                },
                toolbox: {
                  show: false,
                },
                dataZoom: {
                  show: true,
                  realtime: true,
                  start: 0,
                  end: 100,
                  y: 390,
                },
                grid: {
                  width: "700px",
                  height: "300px",
                },
                xAxis: [
                  {
                    // type:'category',
                    type: "value",
                    min: 0,
                    max: xMax + 10000,
                  },
                ],
                yAxis: [
                  {
                    type: "value",
                    postion: "left",
                    min: -(y0Max / 20),
                    max: y0Max + 1000,
                    axisLabel: {
                      formatter: "{value} kbps",
                    },
                  },
                  {
                    type: "value",
                    postion: "right",
                    min: min1,
                    axisLabel: {
                      formatter: "{value}s",
                    },
                  },
                  {
                    type: "value",
                    postion: "right",
                    offset: 38,
                    min: min2,
                    axisLabel: {
                      formatter: "{value}%",
                    },
                  },
                  {
                    type: "value",
                    show: false,
                    max: 10,
                    min: -1,
                  },
                ],
                series: series,
              };
              //var bitrateechart1 = this.$echarts.init(document.getElementById('bitrateechart1'));
              //bitrateechart1.setOption(option1);
              // var option2 = {
              //     tooltip : {
              //         trigger: 'axis',
              //         showDelay: 0             // 显示延迟，添加显示延迟可以避免频繁切换，单位ms
              //     },
              //     legend: {
              //         show:false,
              //     },
              //     toolbox: {
              //         show:false,
              //     },
              //     grid:{
              //         width:'800px',
              //         height:'100px'
              //     },
              //     dataZoom : {
              //         y:-3,
              //         show : true,
              //         realtime: true,
              //         start : 50,
              //         end : 100
              //     },
              //     dataZoom : {
              //         show:false,
              //     },
              //     xAxis : [
              //         {
              //             // type : 'category',
              //             type:'value',
              //         }
              //     ],
              //     yAxis : [
              //         {
              //             type : 'value',
              //         }
              //     ],
              //     series : [
              //         {
              //             name:'Buffer Length',
              //             type:'line',
              //             data:buffer_length,
              //         }
              //     ]
              // };
              // var bitrateechart2 = this.$echarts.init(document.getElementById('bitrateechart2'));
              // bitrateechart2.setOption(option2);

              // var option3 = {
              //     tooltip : {
              //         trigger: 'axis',
              //         showDelay: 0             // 显示延迟，添加显示延迟可以避免频繁切换，单位ms
              //     },
              //     legend: {
              //         show:false,
              //     },
              //     toolbox: {
              //         show:false,
              //     },
              //     grid:{
              //         width:'800px',
              //         height:'100px'
              //     },
              //     dataZoom : {
              //         y:-3,
              //         show : true,
              //         realtime: true,
              //         start : 50,
              //         end : 100
              //     },
              //     dataZoom : {
              //         show:false,
              //     },
              //     xAxis : [
              //         {
              //             // type : 'category',
              //             type:'value',
              //         }
              //     ],
              //     yAxis : [
              //         {
              //             type : 'value',
              //         }
              //     ],
              //     series : [
              //         {
              //             name:'Memory',
              //             type:'line',
              //             data:memory,
              //         },
              //         {
              //             name:'CPU',
              //             type:'line',
              //             data:cpu,
              //         }
              //     ]
              // };
              // var bitrateechart3 = this.$echarts.init(document.getElementById('bitrateechart3'));
              // bitrateechart3.setOption(option3);

              // var option4 = {
              //     tooltip : {
              //         trigger: 'axis',
              //         showDelay: 0             // 显示延迟，添加显示延迟可以避免频繁切换，单位ms
              //     },
              //     legend: {
              //         show:false,
              //     },
              //     toolbox: {
              //         show:false,
              //     },
              //     grid:{
              //         width:'700px',
              //         height:'20px'
              //     },
              //     dataZoom : {
              //         y:-3,
              //         show : true,
              //         realtime: true,
              //         start : 50,
              //         end : 100
              //     },
              //     dataZoom : {
              //         show :false,
              //     },
              //     xAxis : [
              //         {
              //             // type : 'category',
              //             type:'value',
              //         }
              //     ],
              //     yAxis : [
              //         {
              //             type : 'value',
              //             splitNumber:'1',
              //         }
              //     ],
              //     series : [
              //         {
              //             name:'Playing',
              //             type:'line',
              //             symbol:'none',
              //             itemStyle: {normal: {areaStyle: {type: 'default'}}},
              //             data:playing,
              //         },
              //         {
              //             name:'Rebuffering',
              //             type:'line',
              //             symbol:'none',
              //             itemStyle: {normal: {areaStyle: {type: 'default'}}},
              //             data:rebuffering,
              //         }
              //     ]
              // };
              // var bitrateechart4=this.$echarts.init(document.getElementById('bitrateechart2'));
              // bitrateechart4.setOption(option4);
              // bitrateechart1.group='streaming';
              // // bitrateechart2.group='streaming';
              // // bitrateechart3.group='streaming';
              // bitrateechart4.group='streaming';
              // this.$echarts.connect('streaming');
              this.generateSessionSummary(response_value);
              this.streamingtab = "visualization";
              window.scrollTo(0, 0);

              setTimeout(() => {
                console.log("draw", chartId, option1);
                var bitrateechart = this.$echarts.init(
                  document.getElementById(chartId)
                );
                bitrateechart.setOption(option1);
              }, 1000);
            }
          },
          (response) => {
            this.$message("fail to get streaming data");
          }
        );
    },
  },
};
</script>


<style lang="scss">
</style>
