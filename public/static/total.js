
import config from "../../src/config";
export default {
    name: "SCORE",
    data() {
        return {
            processing: false,
            runtaskname: "",
            runtaskid: "",
            runparams: "",
            runname: "",
            RunVisible: false,
            selectnumber: false,
            selectedbutton: false,
            fps: "25",
            nsubsample: "25",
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
            imgnames: [],
            taskall: "",
            presetall: "",
            filerootstate: "Choose",
            assetdirstate: "Choose Remote Dir",
            filelist: [],
            uploadfilepath: "",
            // uploadsrc:'',
            importsrc: "",
            divUploadVisible: false,
            uploadstate: "Upload",
            previewname: "",
            PreviewVisible: false,
            // presetfile:'',
            // importpresetdialog:false,
            // presetsrc:'',
            checkedpresets: [],
            // taskfile:'',
            // tasksrc:'',
            // importtaskdialog:false,
            divfileVisible: false,
            choosefilesrc: "",
            assetresult: true,
            assetsrc: "",
            divassetVisible: false,
            sharelink: "",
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
            drawvis: false,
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
            heights: ["height1", "height2", "height3", "height4"],
            selectedshow: [],
            // shows:['show1','show2','show3','show4'],
            shows: [],
            datatab: "new",
            assetpage: 1,
            runningpage: 1,
            historypage: 1,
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
            getimageflag: "",
            player1: "",
            player2: "",
            inputassetname: false,
            searchremotedir: false,
            updatescorefiles: false,
            loadcanvas: false,
            loadscorefiles: false,
            loadsearchresult: false,
            loadassetfile: false,
            zoomflag: "zoomin",
            left: "30%",
            videodialogwidth: "92%",
            videodialogvisible: false,
            addassetfiledialog: false,
            tablescorefiles: [],
            tableassetedfiles: [],
            tablesearchresult: [],
            assetradio: "",
            tabledata: [],
            assetnamelist: [],
            assetfilelist: [],
            assetname: "",
            assetedfiles: [],
            filetobeasseted: [],
            assetfilefolder: "",
            chosencanvas: "first",
            chosentab: "upload",
            showbutton: "0",
            dialogTableVisible: false,
            dialogFormVisible: false,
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
            formLabelWidth: "120px",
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
            imgsrcs: [],
            imgblobs: [],
            imgloading: {},
            clickedIndex: [],
            charts: [],
            video1: [],
            video2: [],
            videoname: [],
            fileroot: "",
            searchcontent: "",
            menuselected: "3",
            choosefiletab: "byassetid",
            checkedassetname: [],
            partchartvmaf: [],
            partchartpsnr: [],
            partchartssim: [],
            linecolors: [],
            clickedoverall: [],
            assetfolders: [],
            lastassetfolder: [],
            changetype: "new",
        };
    },

    mounted: function () {
        // videojs('my_videoa', {
        //     bigPlayButton: true,
        //     textTrackDisplay: true,
        //     errorDisplay: true,
        //     controlBar: true,
        // });
        let parentDomain = window.location.hostname;
        document.domain = parentDomain;

        this.player1 = videojs("videoa");
        this.player2 = videojs("videob");
        this.$refs.transfervideo.src = config.hostdev + "/browsepy";
        this.$refs.sourceiframe.src = config.hostdev + "/sourcevideoapp";
        this.$refs.transcodediframe.src = config.hostdev + "/transcodedvideoapp";
        this.assetsrc = config.hostdev + "/chooseassetapp";
        this.choosefilesrc = config.hostdev + "/choosefileapp";
        // this.tasksrc=config.hostdev+'/importtaskapp';
        // this.presetsrc=config.hostdev+'/importpresetapp';
        // this.uploadsrc=config.hostdev+'/uploadmetadataapp';
        this.importsrc = config.hostdev + "/v1/streaming/uploadfile";
        this.getfileroot();
        this.loadhistory();
        this.loadtags();
        this.gettagstatistic();
        this.loadpreset();
        this.loadsample();
        this.loadtasks();
        this.gettaskset();
        window.vue = this;

        //this.getrequest();
        // this.drawechart();
        // this.shows=this.statisticdata[0].names.split(',');
        // for(var i=0;i<names.length;i++){
        //     this.shows.push({value:names[i]});
        // }
        // console.log(this.shows);
        if (this.scorefilenames.length == 0) {
            this.scorefiles();
        }
        if (this.tabledata.length == 0) {
            this.getassetfiles();
        }
        var url = window.location.href;
        var params = url.split("?")[1];
        if (params != undefined) {
            var params = params.split("&");
            for (var i = 0; i < params.length; i++) {
                params[i] = params[i].split("=")[1];
            }
            console.log(params);
            if (params.length == 2) {
                if (params[0] == "streaming") {
                    this.menuselected = "6";
                    if (params[1] == "task") {
                        this.streamingtab = "tasks";
                    }
                    if (params[1] == "preset") {
                        this.streamingtab = "preset";
                    }
                }
                if (params[0] == "compare") {
                    this.menuselected = "3";
                    if (params[1] == "asset") {
                        this.dialogFormVisible = true;
                    }
                }
            }
            if (params.length == 3) {
                if (params[0] == "streaming") {
                    this.menuselected = "6";
                    this.streamingtab = "visualization";
                    this.drawbitchart(params[2]);
                }
                if (params[0] == "compare") {
                    this.menuselected = "3";
                    this.choosefiletab = "byassetid";
                    this.$axios
                        .get(config.hostdev + "/v1/compare/assetfiles")
                        .then((response) => {
                            if (
                                parseInt(params[2] >= JSON.parse(response.data)["value"]).length
                            ) {
                                this.$message("Id is out of range");
                            }
                            var assetfiles = JSON.parse(response.data)["value"][
                                parseInt(params[2]) - 1
                            ];
                            this.assetradio = assetfiles["assetname"];
                            // this.checkednames=assetfiles['assetfiles'];
                            this.checkedassetname = assetfiles["assetfiles"].split(",");
                            this.onSubmit();
                        });
                    //this.assetradio=this.tabledata[parseInt(params[2])].radio;
                    //this.checkednames=this.tabledata[parseInt(params[2])].stringfilenames.split(',');
                    //this.onSubmit();
                }
            }
        } else {
            this.menuselected = "3";
        }
        if (window.screen.height > 1000) {
            this.videodialogwidth = "65%";
        }
        window.onresize = () => {
            if (window.screen.height > 1000) {
                this.videodialogwidth = "65%";
            } else {
                this.videodialogwidth = "92%";
            }
        };
        var _this = this;
        document.onkeydown = function (e) {
            let key = window.event.keyCode;
            var viewing = 0;
            if (key == 37 && _this.menuselected == "3" && _this.processing == false) {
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
            if (key == 39 && _this.menuselected == "3" && _this.processing == false) {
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
        //var request={{request|tojson}};
        //console.log(request);
    },
    methods: {
        //getrequest:function(){
        //var request={{request|tojson}};
        //console.log(request);
        //},
        runqrcode: function () {
            // var qrparams0=this.runsets[this.selectedrunset]['params'].split(':');
            // var qrparams='';
            // for(var i=0;i<qrparams0.length;i++){
            //     qrparams=qrparams0[i]+qrparams;
            // }
            // var qrparams=qrparams.split('\"');
            // var qrparams=this.runsets[this.selectedrunset]['params'].split('\"');
            // console.log(qrparams);
            var parmasqrcode =
                this.runsets[this.selectedrunset]["start_id"].toString() +
                "+" +
                this.runsets[this.selectedrunset]["end_id"].toString() +
                "+" +
                this.runsets[this.selectedrunset]["params"].toString();
            parmasqrcode = parmasqrcode.replace(/\s*/g, "");
            // var parmasqrcode=this.runsets[this.selectedrunset]['start_id'].toString()+'+'+this.runsets[this.selectedrunset]['end_id'].toString()+'+'+"-";
            // for(var i=0;i<qrparams.length;i++){
            //     parmasqrcode=parmasqrcode+qrparams[i]+'-';
            // }
            console.log(
                config.hostdev +
                "/v1/streaming/simulation/runtaskset/qrcode/" +
                parmasqrcode
            );
            // var params=new URLSearchParams();
            // params.append('params',this.runsets[this.selectedrunset]['params']);
            // params.append('params','1,2,3');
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
            // this.$axios.post(config.hostdev+'/v1/streaming/simulation/runtaskset/qrcode',params).then(response=>{
            // },response=>{
            //     this.$message('fail to save run task set');
            // });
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
        closechoosedir: function () {
            this.fileroot = choosefileiframe.clickconfirm();
            this.filerootstate = "Choose";
            this.divfileVisible = false;
        },
        closechooseasset: function () {
            this.assetdirstate = "Choose Remote Dir";
            this.divassetVisible = false;
            this.assetresult = true;
            this.assetfilefolder = assetiframe.window.clickconfirm();
            // this.searchremotedir = true;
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
        uploadmetadatajson: function (file, filelist) {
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
        // uploadmetadatajson:function(){
        //     if(this.divUploadVisible==false){
        //         this.divUploadVisible=true;
        //         this.uploadstate="Confirm";
        //     }
        //     else{
        //         this.divUploadVisible=false;
        //         this.uploadstate="Upload";
        //         this.uploadfilepath=uploadiframe.window.clickconfirm();
        //         // this.uploadfilepath='/large/s.json';
        //         var params=new URLSearchParams();
        //         params.append('filepath',this.uploadfilepath);
        //         this.$axios.post(config.hostdev+'/v1/streaming/simulation/importfile',params).then(response=>{
        //             var metadata=JSON.parse(response.data);
        //             var non_ad_time_intervals=metadata['non_ad_time_intervals'];
        //             var ref_start_end='';
        //             var totaltime=0;
        //             for(var i=0;i<non_ad_time_intervals.length;i++){
        //                 ref_start_end+=non_ad_time_intervals[i][0]+','+non_ad_time_intervals[i][1];
        //                 if(i!=non_ad_time_intervals.length-1){
        //                     ref_start_end+=';';
        //                 }
        //                 totaltime=totaltime+non_ad_time_intervals[i][1]-non_ad_time_intervals[i][0];
        //             }
        //             this.refse=ref_start_end;
        //             var dis_start=parseFloat(metadata['preroll']['preroll-duration']);
        //             var dis_end=dis_start+parseFloat(totaltime);
        //             this.disse=dis_start.toString()+','+dis_end.toString();
        //         },response=>{
        //             this.$message('fail to open file');
        //         });
        //     }
        // },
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
                        // for(var i=0;i<ab.length;i++){
                        //     if(last_ab!=ab[i]['value']){
                        //         actual_bandwidth.push([ab[i]['time']-0.01,last_ab]);
                        //         actual_bandwidth.push([ab[i]['time'],ab[i]['value']]);
                        //         xMax+=ab[i]['time'];
                        //     }
                        //     else{
                        //         actual_bandwidth.push([ab[i]['time'],ab[i]['value']]);
                        //     }
                        //     ab_y.push(ab[i]['value']);
                        // }
                        // actual_bandwidth.push([ab[ab.length-1]['time']+10000,ab[ab.length-1]['value']]);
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
        // closetaskimport:function(){
        //     this.importtaskdialog=false;
        //     this.taskfile=taskiframe.window.document.getElementById('taskbutton').name;
        //     //this.taskfile='/large/task1.json';
        //     var params=new URLSearchParams();
        //     params.append('filepath',this.taskfile);
        //     this.$axios.post(config.hostdev+'/v1/streaming/simulation/importfile',params).then(response=>{
        //         var tasks=JSON.parse(response.data);
        //         for(var i=0;i<tasks.length;i++){
        //             var postparams=new URLSearchParams();
        //             postparams.append('task_name',tasks[i]['task_name']);
        //             postparams.append('preset_name',tasks[i]['preset_name']);
        //             postparams.append('sample_name',tasks[i]['sample_name']);
        //             postparams.append('platform_id',tasks[i]['platform_id']);
        //             postparams.append('overall_time',tasks[i]['overall_time']);
        //             if(tasks[i].hasOwnProperty("startup_time")){
        //                 postparams.append('startup_time',tasks[i]['startup_time']);
        //             }
        //             postparams.append('bandwidth_preset',tasks[i]['bandwidth_preset']);
        //             postparams.append('content_stream',tasks[i]['content_stream']);
        //             postparams.append('ad_breaks',tasks[i]['ad_breaks']);
        //             if(tasks[i].hasOwnProperty("network_throughput")){
        //                 postparams.append('network_throughput',tasks[i]['network_throughput']);
        //             }
        //             if(tasks[i].hasOwnProperty("bandwidth_estimation")){
        //                 postparams.append('bandwidth_estimation',tasks[i]['bandwidth_estimation']);
        //             }
        //             if(tasks[i].hasOwnProperty("actual_bandwidth")){
        //                 postparams.append('actual_bandwidth',tasks[i]['actual_bandwidth']);
        //             }
        //             if(tasks[i].hasOwnProperty("buffer_length")){
        //                 postparams.append('buffer_length',tasks[i]['buffer_length']);
        //             }
        //             if(tasks[i].hasOwnProperty("layer_bitrate")){
        //                 postparams.append('layer_bitrate',tasks[i]['layer_bitrate']);
        //             }
        //             if(tasks[i].hasOwnProperty("download_bitrate")){
        //                 postparams.append('download_bitrate',tasks[i]['download_bitrate']);
        //             }
        //             if(tasks[i].hasOwnProperty("player_event")){
        //                 postparams.append('player_event',tasks[i]['player_event']);
        //             }
        //             if(tasks[i].hasOwnProperty("cpu_usage")){
        //                 postparams.append('cpu_usage',tasks[i]['cpu_usage']);
        //             }
        //             if(tasks[i].hasOwnProperty("mem_usage")){
        //                 postparams.append('mem_usage',tasks[i]['mem_usage']);
        //             }
        //             this.$axios.post(config.hostdev+'/v1/streaming/simulation/task',postparams).then(response=>{
        //                 if(JSON.parse(response.data)['status']=='success'){
        //                     console.log('import task');
        //                 }
        //                 else{
        //                     this.$message(JSON.parse(response.data)['message']);
        //                 }
        //             },response=>{
        //                 this.$message('fail to import task');
        //             });
        //         }
        //         this.tasksdata=[];
        //         this.loadtasks();
        //     },response=>{
        //         this.$message('fail to import task');
        //     });
        // },
        // importtask:function(){
        //     this.importtaskdialog=true;
        // },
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
            // for(var i=0;i<this.checkedtasks.length;i++){
            //     var task='';
            //     this.$axios.get(config.hostdev+'/v1/streaming/simulation/task/'+this.checkedtasks[i].toString()).then(response=>{
            //         task=JSON.parse(response.data)['value'];
            //         //taskname=JSON.parse(response.data)['value']['task_name'];
            //         jsonobj.push(task);
            //         //this.savejson(JSON.stringify(task),filename);
            //     },response=>{
            //         this.$message('fail to export preset');
            //     })
            // }
            // // setTimeout(function(){
            // //     console.log(jsonobj);
            // // },5000);
            // var _savejson=this.savejson;
            // setTimeout(function(){
            //     _savejson(JSON.stringify(jsonobj),'task.json')
            // },3000);
        },
        // closepresetimport:function(){
        //     this.importpresetdialog=false;
        //     this.presetfile=presetiframe.window.document.getElementById('presetbutton').name;
        //     //this.taskfile='/large/task1.json';
        //     var params=new URLSearchParams();
        //     params.append('filepath',this.presetfile);
        //     this.$axios.post(config.hostdev+'/v1/streaming/simulation/importfile',params).then(response=>{
        //         var presets=JSON.parse(response.data);
        //         console.log(presets);
        //         for(var i=0;i<presets.length;i++){
        //             var postparams=new URLSearchParams();
        //             postparams.append('preset_name',presets[i]['preset_name']);
        //             postparams.append('bandwidth_preset',presets[i]['bandwidth_preset']);
        //             this.$axios.post(config.hostdev+'/v1/streaming/bandwidth/preset',postparams).then(response=>{
        //                 if(JSON.parse(response.data)['status']=='success'){
        //                     console.log('import preset');
        //                     this.presetdata=[];
        //                     this.loadpreset();
        //                 }
        //                 else{
        //                     this.$message(JSON.parse(response.data)['message']);
        //                 }
        //             },response=>{
        //                 this.$message('fail to import task');
        //             });
        //         }
        //         // this.tasksdata=[];
        //         // this.loadtasks();
        //     },response=>{
        //         this.$message('fail to import preset');
        //     });
        // },
        // importpreset:function(){
        // },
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
            // for(var i=0;i<this.checkedpresets.length;i++){
            //     var preset='';
            //     this.$axios.get(config.hostdev+'/v1/streaming/bandwidth/preset/'+this.checkedpresets[i].toString()).then(response=>{
            //         preset=JSON.parse(response.data)['value'];
            //         jsonobj.push(preset);
            //         //this.savejson(JSON.stringify(preset),'preset.json')
            //     },response=>{
            //         this.$message('fail to export preset');
            //     })
            // }
            // var _savejson=this.savejson;
            // setTimeout(function(){
            //     _savejson(JSON.stringify(jsonobj),'preset.json')
            // },3000);
        },
        showchoosefile: function () {
            if (this.divfileVisible == false) {
                this.fileroot = "/large";
            }
            this.divfileVisible = true;
        },
        showchooseasset: function () {
            if (this.divassetVisible == false) {
                this.assetfilefolder = "/large";
            }
            this.divassetVisible = true;
            this.assetresult = false;
        },
        geturl: function (id) {
            var thisurl = config.hostdev + "/view/compare/asset/" + id.toString();

            this.$alert(thisurl, "", {
                //confirmButtonText:'Go',
                cancelButtonText: "Cancel",
            });
        },
        visualizetasks: function () {
            let chain = Promise.resolve();
            this.sessionSummaries = [];
            this.checkedtasks.forEach((taskId) => {
                chain = chain
                    .catch((e) => { })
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

        // clicktagradio:function(radioid,radioname){
        //     if(this.tagradio==radioname){
        //         this.tagid='';
        //         this.tagradio="";
        //     }
        //     else{
        //         this.tagid=radioid;
        //         this.tagradio=radioname;
        //     }
        // },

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

        changeassetpage: function (assetpage) {
            this.assetpage = assetpage;
        },

        changerunningpage: function (runningpage) {
            this.runningpage = runningpage;
        },

        changehistorypage: function (historypage) {
            this.historypage = historypage;
        },

        calctabclick: function (tabname) {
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

        frameimgerror: function () {
            this.$message("can not load frame image");
        },

        loadvideoerror: function () {
            this.$message("can not load video");
        },

        addasset: function () {
            this.assetfilefolder = "";
            this.tablesearchresult = [];
            this.addassetfiledialog = true;
            this.changetype = "new";
            this.assetname = "";
            this.assetedfiles = [];
            this.tableassetedfiles = [];
            this.inputassetname = false;
            this.assetfolders = [];
        },

        deletefileinasset: function (filetodelete) {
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

        zoominvideo: function () {
            if (this.$refs.videodiv.style.height == "260px") {
                this.$refs.videodiv.style.height = "1100px";
                this.$refs.videodiv.style.width = "897px";
                this.$refs.v2vdiv.style.height = "70px";
                this.$refs.v2vdiv.style.width = "900px";
                this.$refs.videodiv1.style.width = "896px";
                this.$refs.videodiv1.style.height = "504px";
                this.$refs.videodiv1.style.float = "";
                this.$refs.videodiv2.style.width = "896px";
                this.$refs.videodiv2.style.height = "504px";
                this.$refs.videodiv2.style.float = "";
                // this.$refs.videoa.width="896px";
                // this.$refs.videoa.height="504px";
                this.player1.width("896");
                this.player1.height("504");
                this.player2.width("896");
                this.player2.height("504");
                this.zoomflag = "zoomout";
            } else {
                this.$refs.videodiv.style.height = "260px";
                this.$refs.videodiv.style.width = "820px";
                this.$refs.v2vdiv.style.height = "227px";
                this.$refs.v2vdiv.style.width = "9px";
                this.$refs.v2vdiv.style.float = "left";
                this.$refs.videodiv1.style.width = "404px";
                this.$refs.videodiv1.style.height = "227px";
                this.$refs.videodiv1.style.float = "left";
                this.$refs.videodiv2.style.width = "404px";
                this.$refs.videodiv2.style.height = "227px";
                this.$refs.videodiv2.style.float = "left";
                this.player1.width("404");
                this.player1.height("227");
                this.player2.width("404");
                this.player2.height("227");
                this.zoomflag = "zoomin";
            }
            // videodialogvisible=true;
        },

        clickradio: function (clickedradio, radiofiles) {
            if (clickedradio == this.assetradio) {
                this.assetradio = "";
                this.checkedassetname = "";
            } else {
                this.assetradio = clickedradio;
                this.checkedassetname = radiofiles.split(",");
            }
        },

        // openvideodialog: function () {
        // if (this.video1 != "" || this.video2 != "") {
        //     this.$refs.videoc.currentTime = this.$refs.videoa.currentTime;
        //     this.$refs.videod.currentTime = this.$refs.videob.currentTime;
        //     var videos = {
        //             a:Popcorn(this.$refs.videoc),
        //             b: Popcorn(this.$refs.videod),
        //         },
        //         // scrub = (this.$refs.scrub),
        //         loadCount = 0,
        //         events = "play pause timeupdate seeking".split(/\s+/g);

        //     // iterate both media sources
        //     Popcorn.forEach(videos, function (media, type) {
        //         // when each is ready...
        //         media.on("canplayall", function () {
        //             // trigger a custom "sync" event
        //             this.emit("sync");
        //             // set the max value of the "scrubber"
        //             // scrub.attr("max", this.duration());
        //             // Listen for the custom sync event...
        //         }).on("sync", function () {

        //             // Once both items are loaded, sync events
        //             if (++loadCount == 2) {
        //                 // Iterate all events and trigger them on the video B
        //                 // whenever they occur on the video A
        //                 events.forEach(function (event) {
        //                     videos.a.on(event, function () {
        //                         // Avoid overkill events, trigger timeupdate manually
        //                         if (event === "timeupdate") {
        //                             if (!this.media.paused) {
        //                                 return;
        //                             }
        //                             videos.b.emit("timeupdate");
        //                             // update scrubber
        //                             // scrub.val(this.currentTime());
        //                             return;
        //                         }

        //                         if (event === "seeking") {
        //                             videos.b.currentTime(this.currentTime());
        //                         }

        //                         if (event === "play" || event === "pause") {
        //                             videos.b[event]();
        //                         }
        //                     });
        //                 }); //
        //             }
        //         });
        //     });

        //     // scrub.bind("change", function () {
        //     //         var val = this.value;
        //     //         videos.a.currentTime(val);
        //     //         videos.b.currentTime(val);
        //     // });

        //     // With requestAnimationFrame, we can ensure that as
        //     // frequently as the browser would allow,
        //     // the video is resync'ed.
        //     function sync() {
        //         if (videos.b.media.readyState === 2) {
        //             videos.b.currentTime(
        //                 videos.a.currentTime()
        //             );
        //         }

        //     }
        //     sync();
        // }
        // },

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

        changeassetcheckbox: function (assetradio) {
            if (this.assetradio != assetradio) {
                this.assetradio = assetradio;
                this.checkedassetname.splice(0, this.checkedassetname.length - 1);
            }
        },

        closechosenfiletag: function (tag) {
            this.checkedremotenames.splice(this.checkedremotenames.indexOf(tag), 1);
        },

        changeassetfile: function () {
            this.tableassetedfiles = [];
            for (var i = 0; i < this.assetedfiles.length; i++) {
                this.tableassetedfiles.push({
                    files: this.assetedfiles[i],
                    filepath: this.assetfolders[i],
                });
            }
        },

        choosefileclick: function () {
            this.checkednames = [];
            this.checkedremotenames = [];
            this.assetradio = "";
        },

        changeradio: function (chosenassetfiles) {
            this.checkedassetname = chosenassetfiles.split(",");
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
                allassetfiles.push(this.tableassetedfiles[i].files);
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

        changeassetfilefolder: function () {
            if (this.divassetVisible == false) {
                this.divassetVisible = true;
                this.assetresult = false;
                this.assetdirstate = "Search Remote Dir";
            } else {
                this.assetfilefolder = assetiframe.clickconfirm();
                this.assetdirstate = "Choose Remote Dir";
                this.divassetVisible = false;
                this.assetresult = true;
                this.searchremotedir = true;
                this.loadsearchresult = true;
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
                            this.filetobeasseted.pop();
                            this.filetobeasseted.sort();
                            for (var i = 0; i < this.filetobeasseted.length; i++) {
                                this.tablesearchresult.push({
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
                for (var i = 0; i < this.scorefilenames.length; i = i + 2) {
                    if (i + 1 < this.scorefilenames.length) {
                        this.tablescorefiles.push({
                            files1: this.scorefilenames[i],
                            files2: this.scorefilenames[i + 1],
                        });
                    } else {
                        this.tablescorefiles.push({
                            files1: this.scorefilenames[i],
                            files2: "",
                        });
                    }
                }
            }, 1000);
        },

        tabclick(tab, event) {
            if (this.chosentab == "assetid") {
                this.showbutton = 1;
            } else {
                this.showbutton = 0;
                this.imgsrcs = [];
                this.video1 = [];
                this.video2 = [];
            }
        },

        handleSelect(key, keyPath) {
            this.menuselected = key;
            this.imgsrcs = [];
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
                    (response) => {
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

        // clickselected: function (event) {
        //     if (typeof (window.clickedSelectedIndex) != "undefined") {
        //         var clickedIndex = window.clickedSelectedIndex; //this.partchart[0].getElementsAtEvent
        //         (event)[0]["_index"];
        //         var extractnum = this.len / 120;
        //         extractnum = Math.floor(extractnum);
        //         var frameindex = this.clickedoverall - Math.floor(extractnum / 2) + clickedIndex;
        //         this.$refs.videoa.currentTime = frameindex;
        //         this.getimage(frameindex);
        //     }
        // },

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
                        // if(event=="previouspoint"){
                        //     if(start!=0){
                        //         start=start-1;
                        //         end=end-1;
                        //     }
                        // }
                        // if(event=="nextpoint"){
                        //     if(end!=this.len){
                        //         start=start+1;
                        //         end=end+1;
                        //     }
                        // }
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
            this.player1 = videojs("videoa");
            this.player1.src(this.video1);
            this.player2 = videojs("videob");
            this.player2.src(this.video2);

            var _this1 = this;

            this.player1.on("seeking", function () {
                _this1.player2.currentTime(_this1.player1.currentTime());
                if (_this1.getimageflag == 1) {
                    _this1.imgsrcs = [];
                    _this1.getimage(_this1.player1.currentTime());
                }
                _this1.getimageflag = 1;
            });
            this.player1.on("pause", function () {
                _this1.player2.pause();
            });
            this.player1.on("play", function () {
                _this1.player2.play();
            });

            //js('my_videoa', {
            //     bigPlayButton: true,
            //     textTrackDisplay: true,
            //     errorDisplay: true,
            //     controlBar: true,
            // });

            // videojs('my_videob', {
            //     bigPlayButton: true,
            //     textTrackDisplay: true,
            //     errorDisplay: true,
            //     controlBar: true,
            // });
            // var videos = {
            //         a: Popcorn(this.$refs.videoa),
            //         b: Popcorn(this.$refs.videob),
            //     },
            //     // scrub = (this.$refs.scrub),
            //     loadCount = 0,
            //     events = "play pause timeupdate seeking".split(/\s+/g);
            // videos.a.showFrame = this.getimage;

            // // iterate both media sources
            // Popcorn.forEach(videos, function (media, type) {
            //     // when each is ready...
            //     media.on("canplayall", function () {
            //         // trigger a custom "sync" event
            //         this.emit("sync");
            //         // set the max value of the "scrubber"
            //         // scrub.attr("max", this.duration());
            //         // Listen for the custom sync event...
            //     }).on("sync", function () {

            //         // Once both items are loaded, sync events
            //         if (++loadCount == 2) {
            //             // Iterate all events and trigger them on the video B
            //             // whenever they occur on the video A
            //             events.forEach(function (event) {
            //                 videos.a.on(event, function () {
            //                     // Avoid overkill events, trigger timeupdate manually
            //                     if (event === "timeupdate") {
            //                         if (!this.media.paused) {
            //                             return;
            //                         }
            //                         videos.b.emit("timeupdate");
            //                         // update scrubber
            //                         // scrub.val(this.currentTime());
            //                         return;
            //                     }

            //                     if (event === "seeking") {
            //                         console.log('seek in video2...');
            //                         videos.b.currentTime(this.currentTime());
            //                         this.showFrame(this.currentTime());
            //                     }

            //                     if (event === "play" || event === "pause") {
            //                         videos.b[event]();
            //                     }
            //                 });
            //             }); //
            //         }
            //     });
            // });

            // // scrub.bind("change", function () {
            // //         var val = this.value;
            // //         videos.a.currentTime(val);
            // //         videos.b.currentTime(val);
            // // });

            // // With requestAnimationFrame, we can ensure that as
            // // frequently as the browser would allow,
            // // the video is resync'ed.
            // function sync() {
            //     if (videos.b.media.readyState === 2) {
            //         videos.b.currentTime(
            //             videos.a.currentTime()
            //         );
            //     }

            // }
            // sync();
            // setTimeout(() => {
            //     this.$refs.videob.controls = false;
            // }, 3000);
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

            var chartvmaf = this.$refs.vmafline;
            var chartpsnr = this.$refs.psnrline;
            var chartssim = this.$refs.ssimline;
            var chartmsssim = this.$refs.msssimline;
            var legend = this.$refs.legend;

            var ctxv = chartvmaf.getContext("2d");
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
                            if (i == 0) datav.labels.push(j);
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
                                datav.labels.push(j * extractnum + Math.floor(extractnum / 2));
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
                                datav.labels.push(
                                    120 * extractnum +
                                    Math.floor((this.len - 120 * extractnum) / 2)
                                );
                                // for(var k=0;k<datav.labels.length;k++){
                                //   objv.data.push(this.vmaf[i*this.len+datav.labels[k]]);
                                // }
                            }
                        }
                    }
                } else {
                    for (var j = 0; j < this.len; j++) {
                        datav.labels.push(j);
                    }
                }
                datav.datasets.push(objv);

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
            if (Math.min.apply(Math, this.vmaf) != 101) {
                var myLineChart = new Chart(ctxv, {
                    type: "line",
                    data: datav,
                    options: {
                        title: {
                            display: true,
                            text: "Overall",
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
                                        min: 0,
                                        max: 105,
                                    },
                                },
                            ],
                        },
                    },
                });
                this.charts.push(myLineChart);
            } else {
                chartvmaf.style.width = "300px";
                ctxv.font = "20px Georgia";
                ctxv.fillText("There are no VMAF data", 30, 70);
            }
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
                    for (var i = 0; i < this.scorefilenames.length; i = i + 2) {
                        if (i + 1 < this.scorefilenames.length) {
                            this.tablescorefiles.push({
                                files1: this.scorefilenames[i],
                                files2: this.scorefilenames[i + 1],
                            });
                        } else {
                            this.tablescorefiles.push({
                                files1: this.scorefilenames[i],
                                files2: "",
                            });
                        }
                    }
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
                        // this.assetnamelist = responselist[0].split('+');
                        // var asset_files = responselist[1].split('+');
                        // for (var i = 0; i < asset_files.length; i++) {
                        //     var responsefile = asset_files[i].split(',');
                        //     this.assetfilelist.push([responsefile]);
                        //     var assetfilelabel = [];
                        //     for (var j = 0; j < responsefile.length; j++) {
                        //         assetfilelabel.push(responsefile[j] + '&' + this.assetnamelist[i].toString());
                        //     }
                        //     this.tabledata.push({
                        //         filelabel: assetfilelabel,
                        //         files: this.assetfilelist[i],
                        //         radio: this.assetnamelist[i],
                        //         stringfiles: assetfilelabel.toString(),
                        //         stringfilenames: this.assetfilelist[i].toString()
                        //     });
                        // }
                    }
                    // this.assetnamesfromdb=response.data.split(',');
                    // this.assetnamesfromdb.pop();
                    // this.assetnamesfromdb.sort();
                },
                (response) => {
                    this.$message("get asset file error");
                }
            );
        },

        onSubmit() {
            // this.clearcanvas();
            this.video1 = "";
            this.video2 = "";
            console.log("submit!");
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
                if (this.checkedassetname.length == 0) {
                    this.$message("no file selected");
                    return;
                }
                this.checkednames = [];
                for (var i = 0; i < this.checkedassetname.length; i++) {
                    var cur_checked_list = this.checkedassetname[i].split("&");
                    this.checkednames.push(cur_checked_list[0]);
                }
                params.append("type", "byassetid");
                params.append("name", this.assetradio);
                params.append("checkednames", this.checkednames);
            }
            this.loadcanvas = true;
            this.$axios.post(config.hostdev + "/v1/compare/scorefiles", params).then(
                (response) => {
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
                        this.vmaf = this.scores["vmaf"]; //[0];
                        this.psnr = this.scores["psnr"]; //[1];
                        this.ssim = this.scores["ssim"]; //[2];
                        this.ms_ssim = this.scores["ms_ssim"]; //[3];
                        this.v_meanlist = this.scores["v_mean"]; //[4];
                        this.h_meanlist = this.scores["h_mean"]; //[5];
                        this.videoNum = this.v_meanlist.length;
                        this.len = this.vmaf.length / this.videoNum;
                        console.log(this.videoNum, this.len);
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
        },
    },
};
