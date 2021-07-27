<template>
<div id="app" >
    <el-container>
        <el-header>
            <div class="header">
                <br/>
                <img src="./assets/logovideo.jpg" width="190px" height="33px" align="absbottom" margin-right="0">
                <p class="Transcoding">Video Evaluation Platform</p>
            </div>
        </el-header>
        <el-container>
            <el-aside>
                <el-menu :default-active="menuselected" class="menuvertical" active-text-color="#70b734" @select="handleSelect">
                    <el-menu-item index="1">
                        <span class="menuspan" slot="title">Video Assets</span>
                    </el-menu-item>
                    <el-menu-item index="2">
                        <span class="menuspan" slot="title">Transfer Videos</span>
                    </el-menu-item>
                    <el-menu-item index="3">
                        <span class="menuspan" slot="title">Compare Videos</span>
                    </el-menu-item>
                    <el-menu-item index="4">
                        <span class="menuspan" slot="title">Calculate VMAF</span>
                    </el-menu-item>
                    <el-menu-item index="5">
                        <span class="menuspan" slot="title">Video Statistics</span>
                    </el-menu-item>
                    <el-menu-item index="6">
                        <span class="menuspan" slot="title">Streaming Test</span>
                    </el-menu-item>
                </el-menu>
                <viewer ref="myviewer" :images="imgsrcs">
                    <img v-for='(imgsrc,index) in imgsrcs' :src='imgsrc' :alt="imgnames[index]" style="width:153.6px;height:86.4px;margin-left:20px" @onerror="frameimgerror">
                </viewer>
            </el-aside>
            <div>
                <el-main>
                    <el-row v-show="menuselected==1" ></br></el-row>
                    <el-row>
                        <el-col :span="21">
                            <p v-show="menuselected==1" class="Compare">Video Assets</p>
                        </el-col>
                        <el-col :span="3">
                            <el-button v-show="menuselected==1" type="text" icon="el-icon-circle-plus" v-on:click="addasset">New</el-button>
                        </el-col>
                    </el-row>
                    <el-table v-show="menuselected==1" :data="tabledata.slice((assetpage-1)*20,assetpage*20)" style="width:1000px;margin-left:28px;margin-top:10px">
                        <el-table-column prop="radio" label="Asset Name" width="160"></el-table-column>
                        <el-table-column prop="stringfilenames" label="Asset Files" width="480"></el-table-column>
                        <el-table-column fixed="right" label="Action" width="170">
                            <template slot-scope="scope">
                                <el-button v-if="scope.row.radio!=''" type="text" size="small" @click="deleteasset(scope.row.radio)">delete</el-button>
                                <el-button v-if="scope.row.radio!=''" type="text" size="small" @click="editasset(scope.row)">edit</el-button>
                            </template>
                        </el-table-column>
                    </el-table>
                    </br>
                    <div  v-show="menuselected==1" align="center">
                        <el-pagination @current-change="changeassetpage" :current-page="assetpage" :page-size="20" layout="prev, pager, next, jumper" :total="tabledata.length">
                        </el-pagination>
                    </div>
                    <el-dialog ref="assetdialog" title="Edit Asset File" :visible.sync="addassetfiledialog"  width="978px">
                        <div class="dialogdiv" v-show="menuselected==1">
                            <el-input id="assetfolderid" class="assetfolder" v-on:focus="showchooseasset" placeholder="search asset file" prefix-icon="el-icon-search" v-model="assetfilefolder"></el-input>
                            <el-button plain style="float:right" v-on:click="changeassetfilefolder" :loading="searchremotedir">{{assetdirstate}}</el-button>
                            <el-input id="assetvisid" type="text" value="" style="display:none" v-on:focus="closechooseasset"></el-input>
                            <div v-show="divassetVisible==true" style="margin-left:50px;margin-top:20px">
                                <iframe id="assetiframe" ref="assetiframe" name="assetiframe" width="785px" height="620px" :src="assetsrc"></iframe>
                            </div>
                            <div v-show="assetresult==true" class="assetfilediv">
                                <div class="assetpdiv">
                                    <p>Search Results</p>
                                </div>
                                <el-table v-loading="loadsearchresult"  element-loading-text="loading" element-loading-spinner="el-icon-loading" :data="tablesearchresult">
                                    <el-table-column show-overflow-tooltip=true>
                                        <template slot-scope="scope">
                                            <el-checkbox  v-model="assetedfiles" :label="scope.row.files"  v-on:change="changeassetfile">{{scope.row.files}}</el-checkbox>
                                        </template>
                                    </el-table-column>
                                </el-table>
                            </div>
                            <div v-show="assetresult==true" class="assetedfilediv">
                                <div class="assetpdiv">
                                    <p style="width:100px;float:left;">Asset Files</p>
                                    <!-- <el-button plain style="float:right;margin-right:10px;margin-top:4px;" v-on:click="changeassetname()">Save</el-button> -->
                                </div>
                                <div class="assetnamediv">
                                    <el-input class="assetnameinput" placeholder="Asset Name" prefix-icon="el-icon-edit" v-model="assetname" :disabled="inputassetname"></el-input>
                                </div>
                                <div style="margin-top:60px">
                                    <el-table v-loading="loadassetfile" element-loading-text="loading" element-loading-spinner="el-icon-loading" :data="tableassetedfiles">
                                        <el-table-column width="310">
                                            <template slot-scope="scope">
                                                <el-tooltip :disabled="typeof(scope.row.filepath)=='undefined'" effect="dark" :content="scope.row.filepath" placement="top-start">
                                                    <!-- <el-checkbox class="checkbox" v-model="assetedfiles" :label="scope.row.files" :value="scope.row.files" v-on:change="deletefileinasset(scope.row.files)" disabled></el-checkbox> -->
                                                    <span>{{scope.row.files}}</span>
                                                </el-tooltip>
                                            </template>
                                        </el-table-column>
                                        <el-table-column fixed="right" width="50">
                                            <template slot-scope="scope">
                                                <el-button type="text" icon="el-icon-delete" @click="deletefileinasset(scope.row.files)"></el-button>
                                            </template>
                                        </el-table-column>
                                    </el-table>
                                </div>
                            </div>
                            <el-button v-show="assetresult==true" plain style="float:right;margin-right:0px;margin-top:40px;" v-on:click="changeassetname">Save</el-button>
                        </div>
                    </el-dialog>
                    <div v-show="menuselected==2">
                        <!-- <link id="sharelinkid" :href="sharelink" :value="sharelink">{{sharelink}}</link>
                        <el-button  class="btn" :data-clipboard-text="sharelink" v-on:click="copylink">copy</el-button> -->
                        <iframe ref="transfervideo" width="920" height="2000" v-show="menuselected==2" src="" frameborder="no"></iframe>
                    </div>
                    <el-row>
                        <el-col :span="6">
                            <p v-show="menuselected==3" class="Compare">Compare Videos</p>
                            <p v-show="menuselected==4" class="Compare">Calculate VMAF</p>
                            <p v-show="menuselected==5" class="Compare">Video Statistics</p>
                            <p v-show="menuselected==6" class="Compare">Streaming Test</p>
                        </el-col>
                        <el-col :span="3">
                            <el-button v-show="menuselected==3" type="text" icon="el-icon-upload" v-on:click="dialogFormVisible = true;">choose file</el-button>
                        </el-col>
                        <el-col :span="3">
                            <el-button v-show="menuselected==3" v-if="zoomflag=='zoomin'" type="text" icon="el-icon-zoom-in" v-on:click="zoominvideo">zoom in videos</el-button>
                        </el-col>
                        <el-col :span="3">
                            <el-button v-show="menuselected==3" v-if="zoomflag=='zoomout'" type="text" icon="el-icon-zoom-out" v-on:click="zoominvideo">zoom out videos</el-button>
                        </el-col>
                    </el-row>
                    </br>
                    <div class="tabdiv" v-show="menuselected==3">
                        <div ref="videodiv" style="margin-left:20px;width:1000px;height:260px;">
                            <div ref="videodiv1" style="width:404px;height:227px;float:left">
                                <p class="videoname">Video_01 ID:</p>
                                <p class="videoID">{{checkednames[0]}}</p>
                                <div><br/></div>
                                <video id="videoa" ref="videoa" class="video-js vjs-default-skin"  controls preload="auto" height="227" width="404" data-setup='{}'>
                                </video>
                            </div>
                            <div ref="v2vdiv" style="width:129px;height:227px;float:left"></div>
                            <div ref="videodiv2" style="width:404px;height:227px;float:left">
                                <p class="videoname">Video_02 ID:</p>
                                <p class="videoID">{{checkednames[1]}}</p>
                                <div><br/></div>
                                <video id="videob" ref="videob" class="video-js vjs-default-skin" preload="auto" height="227" width="404" data-setup='{}'>
                                </video>                                    
                            </div>
                        </div>

                        <div style="width:1000px;height:40px;"></div>

                        <el-tabs v-model="chosencanvas">
                            <el-tab-pane label="VMAF" name="first">
                                <!-- <span style="float:right;margin-top:2px;font-size:22px"> /25</span> -->
                                <el-tooltip  effect="dark" content="select fps" placement="top">
                                    <el-input-number v-show="selectnumber==true" v-model="fps" @change="changefps" :min="1" :max="30" size="mini" style="float:right" label="fps"></el-input-number>
                                </el-tooltip>
                                <span v-show="selectnumber==true"  style="float:right;margin-top:2px;font-size:22px"> / </span>
                                <el-tooltip class="item" effect="dark" content="select subsample" placement="top">
                                    <el-input-number v-show="selectnumber==true" v-model="nsubsample" @change="changesubsample" :min="1" :max="25" size="mini" style="float:right" label="nsubsample"></el-input-number>
                                </el-tooltip>
                                <div ref="vmafdiv">
                                    <canvas ref="vmafline" v-loading="loadcanvas" element-loading-text="loading" element-loading-spinner="el-icon-loading" v-on:dblclick="clickcanvas($event,0)"></canvas>
                                </div>
                                <br/><br/>
                                <el-button-group v-if="selectedbutton==true"  style="margin-left:208px">
                                    <el-button type="primary" icon="el-icon-arrow-left" v-on:click="previous(0)" plain>previous page</el-button>
                                    <el-button type="primary" v-on:click="next(0)"  plain>next page<i class="el-icon-arrow-right el-icon--right" ></i></el-button>
                                </el-button-group>
                                <el-button-group v-if="selectedbutton==true"  style="margin-left:41px">
                                    <el-button type="primary" icon="el-icon-arrow-left" v-on:click="previouspoint(0)" plain>previous frame</el-button>
                                    <el-button type="primary" v-on:click="nextpoint(0)"  plain>next frame<i class="el-icon-arrow-right el-icon--right" ></i></el-button>
                                </el-button-group>
                                <br/><br/>
                            </el-tab-pane>
                            <el-tab-pane label="PSNR" name="second">
                                <div ref="psnrdiv">
                                    <canvas ref="psnrline"  v-loading="loadcanvas" element-loading-text="loading" element-loading-spinner="el-icon-loading"  v-on:dblclick="clickcanvas($event,1)"></canvas>
                                </div>
                            </el-tab-pane>
                            <el-tab-pane label="SSIM" name="third">
                                <div ref="ssimdiv">
                                    <canvas ref="ssimline"  v-loading="loadcanvas" element-loading-text="loading" element-loading-spinner="el-icon-loading"  v-on:dblclick="clickcanvas($event,2)"></canvas>
                                </div>
                            </el-tab-pane>
                            <el-tab-pane label="MS-SSIM" name="fourth">
                                <div ref="msssimdiv">
                                    <canvas ref="msssimline"  v-loading="loadcanvas" element-loading-text="loading" element-loading-spinner="el-icon-loading" v-on:dblclick="clickcanvas($event,3)"></canvas>
                                </div>
                            </el-tab-pane>
                        </el-tabs>
                        <div>
                            <canvas v-show="chosencanvas=='first'" ref="partoflinevmaf" v-on:dblclick="clickselected($event)"></canvas>
                        </div>
                        <div>
                            <canvas v-show="chosencanvas=='second'" ref="partoflinepsnr" v-on:dblclick="clickselected($event)"></canvas>
                        </div>
                        <div>
                            <canvas v-show="chosencanvas=='third'" ref="partoflinessim" v-on:dblclick="clickselected($event)"></canvas>
                        </div>
                        </div>
                    <!-- <p v-show="menuselected==4" class="Compare">Calculate VMAF</p> -->
                    <div style="margin-left:20px;margin-right:15px" v-show="menuselected==4">
                        <el-tabs v-model="caltab" @tab-click="calctabclick(caltab)">
                            <el-tab-pane label="New Task" style="width:1000px" name="new">
                                <br/>
                                <span style="margin-left:33px;margin-right:8px">Source Video Path:</span>
                                <el-input id="sourcevideoref" style="width:600px;margin-right:10px" placeholder="Choose source video" prefix-icon="el-icon-edit" v-model="sourcevideo"></el-input>
                                <el-button plain ref="choosesource" v-on:click="choosesourcevideo" >{{sourcechoosestate}}</el-button>
                                <div v-show="divSourceVisible==true" style="margin-left:50px;margin-top:20px">
                                    <iframe ref="sourceiframe" name="sourceiframe" width="820px" height="600px" src=""></iframe>
                                </div>
                                
                                <br/>
                                <br/>
                                <span style="margin-right:8px">Transcoded Video Path:</span>
                                <el-input id="transcodedvideoref" style="width:600px;margin-right:10px" placeholder="Choose transcoded video" prefix-icon="el-icon-edit" v-model="transcodedvideo"></el-input>
                                <el-button plain ref="choosetranscoded" v-on:click="choosetranscodedvideo" >{{transcodedchoosestate}}</el-button>
                                <div v-show="divTranscodedVisible==true" style="margin-left:50px;margin-top:20px">
                                    <iframe ref="transcodediframe" name="transcodediframe" width="820px" height="600px" src=""></iframe>
                                </div>
                                <br/>
                                <br/>
                                <span style="margin-left:62px;margin-right:8px">Ref Scan Type:</span>
                                <el-switch v-model="reftype" active-text="interlaced" inactive-text="progressive"></el-switch>
                                <br/>
                                <br/>
                                <span style="margin-left:63px;margin-right:8px">Dis Scan Type:</span>
                                <el-switch v-model="distype" active-text="interlaced" inactive-text="progressive"></el-switch>
                                <br/>
                                <br/>
                                <span style="margin-left:123px;margin-right:8px">Model:</span>
                                <el-switch v-model="model" active-text="phone" inactive-text="tv"></el-switch>
                                <br/>
                                <br/>
                                <span style="margin-left:70px;margin-right:8px">Ref Start End:</span>
                                <el-input style="width:600px;margin-right:10px" placeholder="start1,end1;start2,end2;...;startn,endn" prefix-icon="el-icon-edit" v-model="refse"></el-input>
                                <el-upload :action='importsrc' :show-file-list="false" style="float:right;margin-right:113px"  :on-success="uploadmetadatajson" :file-list="filelist">
                                    <el-button plain  ref="uploadmetadata" >Upload</el-button>
                                </el-upload>
                                <!-- <el-button plain ref="uploadmetadata" v-on:click="uploadmetadatajson" >{{uploadstate}}</el-button> -->
                                <!-- <div v-show="divUploadVisible==true" style="margin-left:50px;margin-top:20px">
                                    <iframe ref="uploadiframe" name="uploadiframe" width="820px" height="600px" :src="uploadsrc"></iframe>
                                </div> -->
                                <br/>
                                <br/>
                                <span style="margin-left:71px;margin-right:8px">Dis Start End:</span>
                                <el-input style="width:600px;margin-right:10px" placeholder="start1,end1;start2,end2;...;startn,endn" prefix-icon="el-icon-edit" v-model="disse"></el-input>
                                <br/>
                                <br/>
                                <span style="margin-left:85px;margin-right:8px">Subsample:</span>
                                <el-input style="width:600px;margin-right:10px" placeholder="default:25" prefix-icon="el-icon-edit" v-model="subsample"></el-input>
                                <br/>
                                <br/>
                                <br/>
                                <el-button style="float:right;margin-right:60px" v-on:click="calculatevmaf" plain >Calculate</el-button>
                            </el-tab-pane>
                            <el-tab-pane label="Running Tasks" name="running">
                                <el-button type="text" style="float:right;margin-right:14px" icon="el-icon-refresh" @click="calctabclick('running')">Refresh</el-button>
                                <el-table :data="calcdata.slice((runningpage-1)*20,runningpage*20)" border style="width:1000px;margin-left:10px">
                                    <el-table-column prop="srcvideo" label="Source Video" width="320px"></el-table-column>
                                    <el-table-column prop="tranvideo" label="Transcoded Video" width="420px"></el-table-column>
                                    <el-table-column prop="createdat" label="Created Time" width="165px"></el-table-column>
                                    <el-table-column label="Action" width="94px">
                                        <template slot-scope="scope">
                                            <el-button @click="showlog(scope.row.tranvideo)" type="text" size="small">show vmaflog</el-button>
                                        </template>
                                    </el-table-column>
                                </el-table>
                                </br>
                                <div align="center">
                                    <el-pagination @current-change="changerunningpage" :current-page="runningpage" :page-size="20" layout="prev, pager, next, jumper" :total="calcdata.length">
                                    </el-pagination>
                                </div>
                            </el-tab-pane>
                            <el-tab-pane label="Completed Tasks" name="completed">
                                <el-button type="text" style="float:right;margin-right:14refreshpx" icon="el-icon-delete" @click="deletehistory">Delete All</el-button>
                                <el-table :data="hisdata.slice((historypage-1)*20,historypage*20)" border style="width:1000px;margin-left:10px">
                                    <el-table-column prop="srcvideo" label="Source Video" width="330px"></el-table-column>
                                    <el-table-column prop="tranvideo" label="Transcoded Video" width="364px"></el-table-column>
                                    <el-table-column prop="createdat" label="Created Time" width="165px"></el-table-column>
                                    <el-table-column label="Action" width="140px">
                                        <template slot-scope="scope">
                                            <el-button @click="showlog(scope.row.tranvideo)" type="text" size="small">logfile</el-button>
                                            <el-button @click="deleteone(scope.row.tranvideo)" type="text" size="small">delete</el-button>
                                        </template>
                                    </el-table-column>
                                </el-table>
                                </br>
                                <div align="center">
                                    <el-pagination @current-change="changehistorypage" :current-page="historypage" :page-size="20" layout="prev, pager, next, jumper" :total="hisdata.length">
                                    </el-pagination>
                                </div>
                            </el-tab-pane>
                        </el-tabs>
                    </div>
                    <div style="margin-left:20px;margin-right:15px" v-show="menuselected==5">
                        <el-tabs v-model="datatab" @tab-click="">
                            <el-tab-pane label="User Tag" name="new">
                                <br/>
                                <span style="margin-left:57px;margin-right:8px">show:</span>
                                <el-select v-model="selectedshow" multiple filterable style="width:800px" placeholder="choose show name">
                                    <el-option v-for="item in shows" :key="item" :label="item" :value="item"></el-option>
                                </el-select>
                                <br/>
                                <br/>
                                <!-- <span style="margin-left:57px;margin-right:8px">show:</span>
                                <el-autocomplete class="inline-input" style="width:800px" v-model="inputedshow" :fetch-suggestiona="QuerySearch" placeholder="Please input shwo name" :trigger-on-focus="false"></el-autocomplete>
                                <br/>
                                <br/> -->
                                <span style="margin-left:54px;margin-right:8px">genre:</span>
                                <el-select v-model="selectedgenre" multiple filterable style="width:800px" placeholder="choose genre name">
                                    <el-option v-for="item in genres" :key="item" :label="item" :value="item"></el-option>
                                </el-select>
                                <br/>
                                <br/>
                                <span style="margin-left:40px;margin-right:8px">channel:</span>
                                <el-select v-model="selectedchannel" multiple filterable style="width:800px" placeholder="choose channel name">
                                    <el-option v-for="item in channels" :key="item" :label="item" :value="item"></el-option>
                                </el-select>
                                <br/>
                                <br/>
                                <span style="margin-left:23px;margin-right:8px">video type:</span>
                                <el-select v-model="selectedtype" multiple filterable style="width:800px" placeholder="choose video type">
                                    <el-option v-for="item in types" :key="item" :label="item" :value="item"></el-option>
                                </el-select>
                                <br/>
                                <br/>
                                <span style="margin-left:10px;margin-right:8px">video height:</span>
                                <el-select v-model="selectedheight" multiple filterable style="width:800px" placeholder="choose video height">
                                    <el-option v-for="item in heights" :key="item" :label="item" :value="item"></el-option>
                                </el-select>
                                <br/>
                                <br/>
                                <br/>
                                <el-button style="float:right;margin-right:40px" v-on:click="searchvideodata" plain >Search</el-button>
                                <br/>
                                <br/>
                                <br/>
                                <el-table :data="usertagdata" border style="width:1000px">
                                    <!-- <el-table-column prop="name" label="tag name" width="100"></el-table-column> -->
                                    <el-table-column fixed label="name" width="200">
                                        <!-- <template slot-scope="scope">
                                            <el-radio class="radio" v-model="tagradio" :label="scope.row.name" v-on:click.native.prevent="clicktagradio(scope.row.id,scope.row.name)"></el-radio>
                                        </template> -->
                                        <template slot-scope="scope">
                                            <el-checkbox v-model="checkedtag" :label="scope.row.name"></el-checkbox>
                                        </template>
                                    </el-table-column>
                                    <el-table-column prop="show" label="show type" width="200"></el-table-column>
                                    <el-table-column prop="genre" label="genre type" width="200"></el-table-column>
                                    <el-table-column prop="channel" label="channel type" width="200"></el-table-column>
                                    <el-table-column prop="type" label="video type" width="200"></el-table-column>
                                    <el-table-column prop="height" label="height" width="200"></el-table-column>
                                    <el-table-column label="action" fixed="right" width="117">
                                        <template slot-scope="scope">
                                            <el-button @click="deletetag(scope.row.id)" type="text" size="small">delete</el-button>
                                        </template>
                                    </el-table-column>
                                </el-table>
                                <br/>
                                <el-button style="float:right;margin-right:40px" v-on:click="Visualizedata" plain >Visualize</el-button>
                            </el-tab-pane>
                            <el-tab-pane label="Visualization" name="visualize">
                                <div><br/></div>
                                <div v-show="drawvis" style="width:430px;height:320px;float:left">
                                    <p style="font-size:20px;font-family:'Helvetica Neue';font-weight:bold" align="center">vmaf score</p>
                                    <div id="vmafechart" style="width:430px;height:270px"></div>
                                </div>
                                <div style="width:50px;height:300px;float:left"></div>
                                <div v-show="drawvis" style="width:430px;height:320px;float:left">
                                    <p style="font-size:20px;font-family:'Helvetica Neue';font-weight:bold" align="center">ssim score</p>
                                    <div id="ssimechart" style="width:430px;height:270px"></div>
                                </div>
                                <div><br/></div>
                                <div v-show="drawvis" style="width:430px;float:left">
                                    <p style="font-size:20px;font-family:'Helvetica Neue';font-weight:bold" align="center">peak bitrate</p>
                                    <el-table :data="peakdata" border>
                                        <el-table-column label="Tag Name" prop="tagname" width="128"></el-table-column>
                                        <el-table-column label="Mean" prop="mean" width="100"></el-table-column>
                                        <el-table-column label="Min" prop="min" width="100"></el-table-column>
                                        <el-table-column label="Max" prop="max" width="100"></el-table-column>
                                    </el-table>
                                </div>
                                <div style="width:50px;height:300px;float:left"></div>
                                <div v-show="drawvis" style="width:430px;float:left">
                                    <p style="font-size:20px;font-family:'Helvetica Neue';font-weight:bold" align="center">average bitrate</p>
                                    <el-table :data="avedata" border>
                                        <el-table-column label="Tag Name" prop="tagname" width="128"></el-table-column>
                                        <el-table-column label="Mean" prop="mean" width="100"></el-table-column>
                                        <el-table-column label="Min" prop="min" width="100"></el-table-column>
                                        <el-table-column label="Max" prop="max" width="100"></el-table-column>
                                    </el-table>
                                </div>
                                <div><br/></div>
                                <div v-show="drawvis" style="width:430px;height:320px;float:left">
                                    <p style="font-size:20px;font-family:'Helvetica Neue';font-weight:bold" align="center">video number</p>
                                    <div id="numberechart" style="width:430px;height:270px"></div>
                                </div>
                            </el-tab-pane>
                            <el-tab-pane label="Statistics" name="statistics">
                                <el-button type="text" style="float:right;margin-right:14px" icon="el-icon-refresh" @click="refreshstatistic()">Refresh</el-button>
                                <el-table :data="statisticdata" border style="width:1000px">
                                    <el-table-column prop="aspect" label="aspect" width="110"></el-table-column>
                                    <el-table-column prop="names" label="names" width="800"></el-table-column>
                                    <el-table-column prop="count" label="count" width="88" ></el-table-column>
                                </el-table>
                            </el-tab-pane>
                        </el-tabs>
                    </div>
                    <!-- <el-dialog ref="importtaskdialog"  title="Choose file to import" :visible.sync="importtaskdialog"  width="920px">
                        <div style="margin-left:50px;margin-top:20px">
                            <iframe id="taskiframe" ref="taskiframe" name="taskiframe" width="785px" height="620px" :src="tasksrc"></iframe>
                            <br/><br/>
                            <el-input id="taskfileid" ref="taskfileref"  name="taskfilename" :value="taskfile" style="display: none;" ></el-input>
                            <el-button style="margin-left:350px" @click="closetaskimport">Close</el-button>
                        </div>
                    </el-dialog> -->
                    <!-- <el-dialog ref="importpresetdialog"  title="Choose file to import" :visible.sync="importpresetdialog"  width="920px">
                        <div style="margin-left:50px;margin-top:20px">
                            <iframe id="presetiframe" ref="presetiframe" name="presetiframe" width="785px" height="620px" :src="presetsrc"></iframe>
                            <br/><br/>
                            <el-input id="presetfileid" ref="presetfileref"  name="presetfilename" :value="presetfile" style="display: none;" ></el-input>
                            <el-button style="margin-left:350px" @click="closepresetimport">Close</el-button>
                        </div>
                    </el-dialog> -->
                    <div style="margin-left:20px;margin-right:15px" v-show="menuselected==6">
                    <el-tabs v-model="streamingtab" @tab-click="clickstreamingtab">
                        <el-tab-pane label="Bandwidth Preset" name="preset">
                            <!-- <el-upload :action='uploadsrc' :on-success="uploadsucess" :file-list="filelist">
                                <el-button>upload</el-button>
                            </el-upload> -->
                            <el-checkbox v-model="presetall"  v-on:change="selectallpreset" style="float:left;margin-top:13px;margin-left:12px">Select All</el-checkbox>
                            <!-- <el-radio v-model="presetall" v-on:change="selectallpreset" style="float:left;margin-top:13px;margin-left:12px" label="2">Select All</el-radio> -->
                            <el-upload :action='importsrc' :show-file-list="false" style="float:right;margin-right:34px" :on-error="importpresetsucess" :on-success="importpresetsucess" :file-list="filelist">
                                <el-button type="text"  icon="el-icon-upload2">Import</el-button>
                            </el-upload>
                            <!-- <el-button type="text" style="float:right;margin-right:34px" icon="el-icon-upload2" @click="importpreset">Import</el-button> -->
                            <el-button type="text" style="float:right;margin-right:24px" icon="el-icon-download" @click="exportpreset">Export</el-button>
                            <el-button type="text" style="float:right;margin-right:14px" icon="el-icon-circle-plus" @click="addpreset">New</el-button>
                            <el-table :data="presetdata" border style="width:1030px">
                                <el-table-column label="id" width="60">
                                    <template slot-scope="scope">
                                        <el-checkbox-group v-model="checkedpresets">
                                            <el-checkbox :label="scope.row.id"></el-checkbox>
                                        </el-checkbox-group>
                                    </template>
                                </el-table-column>
                                <!-- <el-table-column prop="id" label="id" width="80"></el-table-column> -->
                                <el-table-column prop="name" label="name" width="782"></el-table-column>
                                <el-table-column label="action"  width="167">
                                    <template slot-scope="scope">
                                        <el-button @click="deletepreset(scope.row.id)" type="text" size="small">delete</el-button>
                                        <el-button @click="editpreset(scope.row.id,scope.row.actual_bandwidth,scope.row.name)" type="text" size="small">edit</el-button>
                                    </template>
                                </el-table-column>
                            </el-table>
                        </el-tab-pane>
                        <el-tab-pane label="Simulation Sample" name="sample">
                            <el-button type="text" style="float:right;margin-right:14px" icon="el-icon-circle-plus" @click="addsample">New</el-button>
                            <el-table :data="sampledata" border style="width:1030px">
                                <el-table-column prop="id" label="id" width="80"></el-table-column>
                                <el-table-column prop="name" label="name" width="199"></el-table-column>
                                <el-table-column prop="content_stream" label="content stream" width="583"></el-table-column>
                                <el-table-column label="action"  width="167">
                                    <template slot-scope="scope">
                                        <el-button @click="deletesample(scope.row.id)" type="text" size="small">delete</el-button>
                                        <el-button @click="editsample(scope.row.id,scope.row.ad_breaks,scope.row.content_stream,scope.row.name)" type="text" size="small">edit</el-button>
                                    </template>
                                </el-table-column>
                            </el-table>
                        </el-tab-pane>
                        <el-tab-pane label="Streaming Tasks" name="tasks">
                            <el-checkbox v-model="taskall"  v-on:change="selectalltask" style="float:left;margin-top:13px;margin-left:12px">Select All</el-checkbox>
                            <el-upload :action='importsrc' :show-file-list="false" style="float:right;margin-right:34px" :on-error="importtasksucess" :on-success="importtasksucess" :file-list="filelist">
                                <el-button type="text"  icon="el-icon-upload2">Import</el-button>
                                <!-- <el-button type="text"  icon="el-icon-upload2">Import</el-button> -->
                            </el-upload>
                            <!-- <el-button type="text" style="float:right;margin-right:44px" icon="el-icon-upload2" @click="importtask">Import</el-button> -->
                            <el-button type="text" style="float:right;margin-right:34px" icon="el-icon-download" @click="exporttask">Export</el-button>
                            <el-button type="text" style="float:right;margin-right:24px" icon="el-icon-picture" @click="visualizetasks">Visualization</el-button>
                            <el-button type="text" style="float:right;margin-right:10px" icon="el-icon-tickets" @click="showsummary">Summary</el-button>
                            <el-button type="text" style="float:right;margin-right:5px" icon="el-icon-circle-plus" @click="addtask">New</el-button>
                            <input ref="importfile" type="file" name="importfile" style="display: none;" />
                            <el-table :data="tasksdata" border style="width:1030px">
                                <el-table-column label="id" width="60">
                                    <template slot-scope="scope">
                                        <el-checkbox-group v-model="checkedtasks">
                                            <el-checkbox :label="scope.row.id"></el-checkbox>
                                        </el-checkbox-group>
                                    </template>
                                </el-table-column>
                                <!--<el-table-column prop="id" label="id" width="50"></el-table-column>-->
                                <el-table-column prop="name" label="name" width="184"></el-table-column>
                                <el-table-column prop="overall_time" label="overall time" width="105"></el-table-column>
                                <el-table-column prop="content_stream" label="content stream" width="377"></el-table-column>
                                <el-table-column label="action"  width="302">
                                    <template slot-scope="scope">
                                        <el-button @click="drawsinglechart(scope.row.id)" type="text" size="small">visualize</el-button>
                                        <el-button @click="deletetask(scope.row.id)" type="text" size="small">delete</el-button>
                                        <el-button @click="edittask(scope.row.id,scope.row.name,scope.row.preset_name,scope.row.sample_name,scope.row.platform_id)" type="text" size="small">edit</el-button>
                                        <el-button @click="duplicatetask(scope.row.preset_name,scope.row.sample_name,scope.row.platform_id)" type="text" size="small">duplicate</el-button>
                                        <el-button @click="showqr(scope.row.id)" type="text" icon="el-icon-view" size="small" circle>QR</el-button>
                                    </template>
                                </el-table-column>
                            </el-table>
                        </el-tab-pane>
                        <el-tab-pane label="Task Set" name="set">
                            <el-button type="text" style="float:right;margin-right:5px" icon="el-icon-circle-plus" @click="addtaskset">New</el-button>
                            <el-table :data="taskset" border style="width:1030px">
                                <el-table-column prop="id" label="id" width="60"></el-table-column>
                                <el-table-column prop="name" label="name" width="284"></el-table-column>
                                <el-table-column prop="start_id" label="start" width="204"></el-table-column>
                                <el-table-column prop="end_id" label="end" width="204"></el-table-column>
                                <el-table-column label="action" width="276">
                                    <template slot-scope="scope">
                                        <el-button @click="runtask(scope.row.rowid,scope.row.name)" type="text" size="small">run</el-button>
                                        <el-button @click="tasksummary(scope.row.name)" type="text" size="small">summary</el-button>
                                    </template>
                                </el-table-column>
                            </el-table>
                        </el-tab-pane>
                        <el-tab-pane label="Visualization" name="visualization">
                        <!--
                            <div style="float:left;margin-top:10px;margin-bottom:16px">
                                <span id="task_name"></span>
                            </div>
                            <div id="bitrateechart1" style="float:left;width:900px;height:450px"></div>
                            <div id="vis_session_summary" style="float:left;width:150px;border:2px solid #000;padding-left:5px;padding-bottom:5px;margin-top:30px">
                                <div style="margin-top:16px">
                                    <span style="font-weight:bold"> Session Summary</span>
                                </div>
                                <div style="margin-top:16px">
                                    Startup Time: <span id="vis_summary_startup_time" style="font-size:12px"></span>
                                </div>
                                <div style="margin-top:16px">
                                    Startup Bitrate: <span id="vis_summary_startup_bitrate" style="font-size:12px"></span>
                                </div>
                                <div style="margin-top:16px">
                                    Average Bitrate: <span id="vis_summary_average_bitrate" style="font-size:12px"></span>
                                </div>
                                <div style="margin-top:16px">
                                    Bitrate Switches: <span id="vis_summary_bitrate_switches" style="font-size:12px"></span>
                                </div>
                                <div style="margin-top:16px">
                                    Rebuffer Count: <span id="vis_summary_rebuffer_count" style="font-size:12px"></span>
                                </div>
                                <div style="margin-top:16px">
                                    Rebuffer Time: <span id="vis_summary_rebuffer_time" style="font-size:12px"></span>
                                </div>
                                <div style="margin-top:16px">
                                    Average Buffer Length: <span id="vis_summary_avg_buffer_length" style="font-size:12px"></span>
                                </div>
                            </div>
                            -->
                            <div v-for="(summary, index) in sessionSummaries">
                                <div style="margin-top:10px;margin-bottom:16px;">
                                    <span>{{ summary.task_name }}</span>
                                </div>
                                <div :id="'echart' + index" style="width:100%;height:450px"></div>
                            </div>
                            <div>
                                <table border="1" rules="all">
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
                                        <tr v-for="summary in sessionSummaries">
                                            <td class="summary-td">
                                                <a :href="summary.task_link" target="_blank">{{ summary.task_name }}</a>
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
                        </el-tab-pane>
                    </el-tabs>
                    </div>                    
                </el-main>
            </div>
        </el-container>

    </el-container>
    <el-dialog title="Choose File" :visible.sync="dialogFormVisible" width="1160px">
        <el-tabs type="border-card" v-model="choosefiletab" @tab-click="choosefileclick">
            <el-tab-pane label="By Asset Name" name="byassetid">
                <el-table :data="tabledata" >
                    <el-table-column fixed label="name" width="240">
                        <template slot-scope="scope">
                            <el-radio class="radio" v-model="assetradio" :label="scope.row.radio" v-on:change="changeradio(scope.row.stringfiles)" v-on:click.native.prevent="clickradio(scope.row.radio,scope.row.stringfiles)"></el-radio>
                        </template>
                    </el-table-column>
                    <el-table-column prop="files" label="files" width="660">
                        <template slot-scope="scope">
                            <el-checkbox-group v-model="checkedassetname">
                                <el-checkbox v-for="(name,index) in scope.row.files[0]" :label="scope.row.filelabel[index]" v-on:change="changeassetcheckbox(scope.row.radio)">{{name}}</el-checkbox>
                            </el-checkbox-group>
                        </template>
                    </el-table-column >
                    <el-table-column prop="action" label="action" width="180">
                        <template slot-scope="scope">
                            <el-button @click="geturl(scope.row.id)" type="text" >share link</el-button>
                        </template>
                    </el-table-column>
                </el-table>
            </el-tab-pane>
            <el-tab-pane label="By Remote Dir" name="byremotedir">
                <div style="position:relative;left:35px">
                    <span style="margin-left:15px;margin-right:8px">Work Dir:</span>
                    <el-input id="choosefileid" class="searchroot" placeholder="search file root" prefix-icon="el-icon-search"  v-on:focus="showchoosefile"  v-model="fileroot"></el-input>
                    <el-button plain v-on:click="changefileroot" :disabled="updatescorefiles">{{filerootstate}}</el-button>
                    </el-row>
                    <div v-show="divfileVisible==true" style="margin-left:85px;margin-top:20px">
                        <iframe id="choosefileiframe" ref="choosefileiframe" name="choosefileiframe" width="785px" height="320px" :src="choosefilesrc"></iframe>
                    </div>
                    <br/><br/>
                    <span style="margin-left:25px;margin-right:8px">Search:</span>
                    <el-input class="searchfile" placeholder="Filter Score Files" prefix-icon="el-icon-search" v-model="searchcontent" v-on:input="changesearchcontent"></el-input>
                </div>
                <div><br/></div>
                    <span style="margin-left:23px;margin-right:8px">Chosen Files:</span>
                    <div style="margin-left:118px">
                        <el-tag style="margin-left:10px;margin-bottom:5px" v-for="tag in checkedremotenames" :key="tag" closable :disable-transitions="false" type="success" @close="closechosenfiletag(tag)">{{tag}}</el-tag>
                    </div>
                    <div><br/></div>
                        <el-form :model="form">
                            <el-form-item label="Score Files:" v-loading="loadscorefiles" element-loading-text="loading" element-loading-spinner="el-icon-loading" :label-width="formLabelWidth">
                                <el-table :data="tablescorefiles">
                                    <el-table-column width="460">
                                        <template slot-scope="scope">
                                            <el-checkbox v-model="checkedremotenames" :label="scope.row.files1" :value="scope.row.files"></el-checkbox>
                                        </template>
                                    </el-table-column>
                                    <el-table-column width="460">
                                        <template slot-scope="scope">
                                            <el-checkbox v-model="checkedremotenames" v-if="scope.row.files2!=''" :label="scope.row.files2" :value="scope.row.files"></el-checkbox>
                                        </template>
                                    </el-table-column>
                                </el-table>
                            </el-form-item>
                        </el-form>
            </el-tab-pane>
        </el-tabs>
        <div slot="footer" class="dialog-footer">
            <el-button @click="dialogFormVisible = false">Cancel</el-button>
            <el-button type="primary" @click="dialogFormVisible = false;onSubmit();">Submit</el-button>
        </div>
    </el-dialog>
    <el-dialog  title="Taks Summary" :visible.sync="SummaryVisible" width="1030px">
        <div>
            <table  border="1" rules="all">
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
                    <tr v-for="summary in sessionSummaries">
                        <td class="summary-td">
                            <a :href="summary.task_link" target="_blank">{{ summary.task_name }}</a>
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
    </el-dialog>
    <el-dialog  title="VMAF Log" :visible.sync="LogFileVisible" width="1160px">
        <textarea ref='logfile' style="margin-left:53px;width:1000px;height:450px" value=''></textarea>
    </el-dialog>
    <el-dialog  title="Add New Task Set" :visible.sync="AddTaskSetVisible" width="600px">
        <span style="font-weight:bold;margin-right:5px;margin-left:20px">Set Name:</span><el-input v-model="tasksetname" style="width:440px;margin-right:10px" placeholder="Input task set name"></el-input><br/><br/>
        <span style="font-weight:bold;margin-right:5px;margin-left:34px">Start ID:</span><el-input v-model="setstartid" style="width:440px;margin-right:10px" placeholder="Input start id"></el-input><br/><br/>
        <span style="font-weight:bold;margin-right:5px;margin-left:40px">End ID:</span><el-input v-model="setendid" style="width:440px;margin-right:10px" placeholder="Input end id"></el-input><br/><br/><br/>
        <div align="center">
            <el-button @click="submittaskset">Submit</el-button>
        </div>
    </el-dialog>
    <el-dialog  title="Run Task Set" :visible.sync="RunVisible" width="600px">
        <span style="font-weight:bold;margin-right:5px;margin-left:39px">Name:</span><el-input v-model="runname" style="width:440px;margin-right:10px" placeholder="Input new name"></el-input><br/><br/>
        <span style="font-weight:bold;margin-right:5px;margin-left:28px">Params:</span><el-input v-model="runparams" style="width:440px;margin-right:10px" placeholder="Input params"></el-input><br/><br/>
        <div align="center">
            <el-button @click="submitruntaskset">Submit</el-button>
        </div>
    </el-dialog>
    <el-dialog  title="Run task set summary" :visible.sync="RunTaskSetVisible" width="830px">
        <el-cascader
            :options="options"
            v-model="selectedrunset"
            style="margin-left:10px;width:770px"
            @change="showsetsummary">
        </el-cascader>
        <br/><br/>
        <div>
            <table style="margin-left:10px"  border="1" rules="all">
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
                    <tr v-for="summary in sessionSummaries">
                        <td class="summary-td">
                            <a :href="summary.task_link" target="_blank">{{ summary.task_name }}</a>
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
        <el-button type="text" @click="runqrcode" style="float:right;">show qr code</el-button>
        <br/>
    </el-dialog>
    <el-dialog title="Video Info" :visible.sync="VideoInfoVisible" width="600px">
        <span style="font-weight:bold;margin-right:5px">show:</span><span>{{showtype}}</span><br/>
        <span style="font-weight:bold;margin-right:5px">genre:</span><span>{{genretype}}</span><br/>
        <span style="font-weight:bold;margin-right:5px">channel:</span><span>{{channeltype}}</span><br/>
        <span style="font-weight:bold;margin-right:5px">video type:</span><span>{{videotype}}</span><br/>
        <span style="font-weight:bold;margin-right:5px">video height:</span><span>{{videoheight}}</span><br/>
        <!-- <span>video width:</span><p>{{videowidth}}</p> -->
        <span style="font-weight:bold;margin-right:5px">mean vmaf score:</span><span>{{meanvmaf}}</span><br/>
        <span style="font-weight:bold;margin-right:5px">min vmaf score:</span><span>{{minvmaf}}</span><br/>
        <span style="font-weight:bold;margin-right:5px">max vmaf score:</span><span>{{maxvmaf}}</span><br/>
        <span style="font-weight:bold;margin-right:5px">mean ssim score</span><span>{{meanssim}}</span><br/>
        <span style="font-weight:bold;margin-right:5px">min ssim score:</span><span>{{minssim}}</span><br/>
        <span style="font-weight:bold;margin-right:5px">max ssim score:</span><span>{{maxssim}}</span><br/>
        <span style="font-weight:bold;margin-right:5px">mean peak bitrate:</span><span>{{meanpeak}}</span><br/>
        <span style="font-weight:bold;margin-right:5px">min peak bitrate:</span><span>{{minpeak}}</span><br/>
        <span style="font-weight:bold;margin-right:5px">max peak bitrate:</span><span>{{maxpeak}}</span><br/>
        <span style="font-weight:bold;margin-right:5px">mean average bitrate:</span><span>{{meanave}}</span><br/>
        <span style="font-weight:bold;margin-right:5px">min average bitrate:</span><span>{{minave}}</span><br/>
        <span style="font-weight:bold;margin-right:5px">max average bitrate:</span><span>{{maxave}}</span><br/>
        <span style="font-weight:bold;margin-right:5px">video number:</span><span>{{videonum}}</span><br/>
        <div align="center">
            <!-- <p>Do you want to save it as new tag?</p> -->
            <el-button @click="savetag">Save as tag</el-button>
            <el-button @click="VideoInfoVisible=false">Close</el-button>
        </div>
    </el-dialog>
    <el-dialog title="Add New Preset" :visible.sync="PresetVisible" width="600px">
        <span style="font-weight:bold;margin-right:5px">Actual Bandwidth:</span><el-input v-model="preset_actual" placeholder="[{'time':xx,'value':xx},{'time':xx,'value':xx}]"></el-input><br/><br/>
        <span style="font-weight:bold;margin-right:5px">Preset Name:</span><el-input v-model="preset_name" placeholder="network preset name"></el-input><br/><br/>
        <br/>
        <div align="center">
            <el-button @click="submitpreset">Submit</el-button>
            <el-button @click="previewpreset">Preview</el-button>
        </div>
    </el-dialog>
    <el-dialog :title="previewname" :visible.sync="PreviewVisible" width="1000px">
        <div id="previewid" style="width:90%;height:450px"></div>
    </el-dialog>
    <el-dialog title="Add New Sample" :visible.sync="SampleVisible" width="600px">
        <span style="font-weight:bold;margin-right:5px">Ad Breaks:</span><el-input v-model="sample_ad" placeholder="[{'time':xx,'value':xx},{'time':xx,'value':xx}]"></el-input><br/><br/>
        <span style="font-weight:bold;margin-right:5px">Content Stream:</span><el-input v-model="sample_content" placeholder="url for main video stream"></el-input><br/><br/>
        <span style="font-weight:bold;margin-right:5px">Sample Name:</span><el-input v-model="sample_name" placeholder="video sample name"></el-input><br/><br/>
        <br/>
        <div align="center">
            <el-button @click="submitsample">Submit</el-button>
        </div>    
    </el-dialog>
    <el-dialog title="Add New Task" :visible.sync="TaskVisible" width="600px">
        <span style="font-weight:bold;margin-right:5px;margin-left:20px">Name:</span><el-input v-model="task_name" style="width:450px;margin-right:10px" placeholder="Input task name"></el-input><br/><br/>
        <span style="font-weight:bold;margin-right:5px;margin-left:15px">Preset:</span><el-select v-model="selectedpreset" placeholder="Choose a preset"><el-option v-for="item in presetdata" :key="item.id" :label="item.name" :value="item.id"></el-option></el-select><br/><br/>
        <span style="font-weight:bold;margin-right:5px;margin-left:10px">Sample:</span><el-select v-model="selectedsample" placeholder="Choose a sample"><el-option v-for="item in sampledata" :key="item.id" :label="item.name" :value="item.id"></el-option></el-select><br/><br/>
        <span style="font-weight:bold;margin-right:5px;margin-left:5px">Platform:</span><el-select v-model="selectedplatform" placeholder="Choose a platform"><el-option v-for="item in platform" :key="item.id" :label="item.name" :value="item.id"></el-option></el-select><br/><br/><br/>
        <div align="center">
            <el-button @click="submittask">Submit</el-button>
        </div> 
    </el-dialog>
</div>
</template>

<script>
import config from './config'
export default {
    name: "SCORE",
    data() {
        return {
            processing:false, 
            runtaskname:'',
            runtaskid:'',
            runparams:'',
            runname:'',
            RunVisible:false,
            selectnumber:false,
            selectedbutton:false,
            fps:'25',
            nsubsample:'25',
            runsets:[],
            options:[],
            selectedrunset:[],
            run_task_start:'',
            run_task_end:'',
            RunTaskSetVisible:false,
            tasksetname:'',
            setstartid:'',
            setendid:'',
            AddTaskSetVisible:false,
            taskset:[],
            SummaryVisible:false,
            imgnames:[],
            taskall:'',
            presetall:'',
            filerootstate:'Choose',
            assetdirstate:'Choose Remote Dir',
            filelist:[],
            uploadfilepath:'',
            // uploadsrc:'',
            importsrc:'',
            divUploadVisible:false,
            uploadstate:'Upload',
            previewname:'',
            PreviewVisible:false,
            // presetfile:'',
            // importpresetdialog:false,
            // presetsrc:'',
            checkedpresets:[],
            // taskfile:'',
            // tasksrc:'',
            // importtaskdialog:false,
            divfileVisible:false,
            choosefilesrc:'',
            assetresult:true,
            assetsrc:'',
            divassetVisible:false,
            sharelink:'',
            sessionSummaries: [],
            checkedtasks:[],
            edittaskid:'',
            tasksubmitway:'new',
            TaskVisible:false,
            task_name:'',
            selectedpreset:'',
            selectedsample:'',
            selectedplatform:'',
            platform:[{id:0,name:'web'},{id:1,name:'android'},{id:2,name:'ios'}],
            SampleVisible:false,
            sample_ad:'',
            sample_content:'',
            sample_name:'',
            sampleflag:'add',
            sample_id:'',
            PresetVisible:false,
            preset_actual:'',
            preset_name:'',
            presetflag:'add',
            preset_id:'',
            sampledata:[],
            presetdata:[],
            streamingtab:'preset',
            tasksdata:[],
            drawvis:false,
            peakdata:[],
            avedata:[],
            checkedtag:[],
            statisticdata:[],
            usertagdata:[],
            showtype:'',
            genretype:'',
            channeltype:'',
            videotype:'',
            videoheight:'',
            videonum:'',
            meanvmaf:'',
            minvmaf:'',
            maxvmaf:'',
            minssim:'',
            maxssim:'',
            meanssim:'',
            meanpeak:'',
            minpeak:'',
            maxpeak:'',
            meanave:'',
            minave:'',
            maxave:'',
            VideoInfoVisible:false,
            selectedgenre:[],
            genres:[],
            selectedchannel:[],
            channels:[],
            selectedtype:[],
            types:[],
            selectedheight:[],
            heights:['height1','height2','height3','height4'],            
            selectedshow:[],
            // shows:['show1','show2','show3','show4'],
            shows:[],
            datatab:'new',
            assetpage:1,
            runningpage:1,
            historypage:1,
            hisdata:[],
            caltab:'new',
            LogFileVisible:false,
            calcdata:[],
            reftype:false,
            distype:false,
            model:false,
            refse:'',
            disse:'',
            subsample:'',
            divTranscodedVisible:false,
            sourcechoosestate:"Choose",
            transcodedchoosestate:"Choose",
            sourcevideo:'',
            transcodedvideo:'',
            divSourceVisible:false,
            getimageflag:'',
            player1:'',
            player2:'',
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
            chosencanvas: 'first',
            chosentab: 'upload',
            showbutton: '0',
            dialogTableVisible: false,
            dialogFormVisible: false,
            form: {
                // name: '',
                // region: '',
                // date1: '',
                // date2: '',
                delivery: false,
                type: [],
                resource: '',
                desc: ''
            },
            formLabelWidth: '120px',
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
            menuselected: '3',
            choosefiletab: 'byassetid',
            checkedassetname: [],
            partchartvmaf: [],
            partchartpsnr: [],
            partchartssim: [],
            linecolors: [],
            clickedoverall: [],
            assetfolders: [],
            lastassetfolder: [],
            changetype: "new",
        }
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
        
        this.player1=videojs("videoa");
        this.player2=videojs("videob");
        this.$refs.transfervideo.src=config.hostdev+'/browsepy';
        this.$refs.sourceiframe.src=config.hostdev+'/sourcevideoapp';
        this.$refs.transcodediframe.src=config.hostdev+'/transcodedvideoapp';
        this.assetsrc=config.hostdev+'/chooseassetapp';
        this.choosefilesrc=config.hostdev+'/choosefileapp';
        // this.tasksrc=config.hostdev+'/importtaskapp';
        // this.presetsrc=config.hostdev+'/importpresetapp';
        // this.uploadsrc=config.hostdev+'/uploadmetadataapp';
        this.importsrc=config.hostdev+'/v1/streaming/uploadfile';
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
        var url=window.location.href;
        var params=url.split('?')[1];
        if(params!=undefined){
            var params=params.split('&');
            for(var i=0;i<params.length;i++){
                params[i]=params[i].split('=')[1];
            }
            console.log(params);
            if(params.length==2){
                if(params[0]=='streaming'){
                    this.menuselected='6';
                    if(params[1]=='task'){
                        this.streamingtab='tasks';
                    }
                    if(params[1]=='preset'){
                        this.streamingtab='preset';
                    }
                }
                if(params[0]=='compare'){
                    this.menuselected='3';
                    if(params[1]=='asset'){
                        this.dialogFormVisible=true;
                    }
                }
            }
            if(params.length==3){
                if(params[0]=='streaming'){
                    this.menuselected='6';
                    this.streamingtab='visualization';
                    this.drawbitchart(params[2]);
                }
                if(params[0]=='compare'){
                    this.menuselected='3';
                    this.choosefiletab='byassetid';
                    this.$http.get(config.hostdev + '/v1/compare/assetfiles').then(response => {
                        if(parseInt(params[2]>=JSON.parse(response.data)['value']).length){
                            this.$message('Id is out of range');
                        }
                        var assetfiles=JSON.parse(response.data)['value'][parseInt(params[2])-1];
                        this.assetradio=assetfiles['assetname'];
                        // this.checkednames=assetfiles['assetfiles'];
                        this.checkedassetname=assetfiles['assetfiles'].split(',');
                        this.onSubmit();
                    });
                    //this.assetradio=this.tabledata[parseInt(params[2])].radio;
                    //this.checkednames=this.tabledata[parseInt(params[2])].stringfilenames.split(',');
                    //this.onSubmit();
                }
            }
        }
        else{
            this.menuselected='3';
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
        }
        var _this = this;
        document.onkeydown = function(e) {
            let key = window.event.keyCode;
            var viewing=0;
            if (key == 37 && _this.menuselected=='3' && _this.processing==false) {
                if(_this.$refs.myviewer.$viewer.fulled==true){
                    viewing=1;
                    _this.processing=true;
                }
                _this.previouspoint(0);
                if(viewing==1){
                    setTimeout(() => {
                        _this.$refs.myviewer.$viewer.view();
                        _this.processing=false;
                    },200);
                }
            }
            if(key==39  && _this.menuselected=='3' && _this.processing==false){
                if(_this.$refs.myviewer.$viewer.fulled==true){
                    viewing=1;
                    _this.processing=true;
                }
                _this.nextpoint(0);
                if(viewing==1){
                    setTimeout(() => {
                        _this.$refs.myviewer.$viewer.view();
                        _this.processing=false;
                    },200);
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
        runqrcode:function(){
            // var qrparams0=this.runsets[this.selectedrunset]['params'].split(':');
            // var qrparams='';
            // for(var i=0;i<qrparams0.length;i++){
            //     qrparams=qrparams0[i]+qrparams;
            // }
            // var qrparams=qrparams.split('\"');
            // var qrparams=this.runsets[this.selectedrunset]['params'].split('\"');
            // console.log(qrparams);
            var parmasqrcode=this.runsets[this.selectedrunset]['start_id'].toString()+'+'+this.runsets[this.selectedrunset]['end_id'].toString()+'+'+this.runsets[this.selectedrunset]['params'].toString();
            parmasqrcode=parmasqrcode.replace(/\s*/g,"");
            // var parmasqrcode=this.runsets[this.selectedrunset]['start_id'].toString()+'+'+this.runsets[this.selectedrunset]['end_id'].toString()+'+'+"-";
            // for(var i=0;i<qrparams.length;i++){
            //     parmasqrcode=parmasqrcode+qrparams[i]+'-';
            // }
            console.log(config.hostdev+'/v1/streaming/simulation/runtaskset/qrcode/'+parmasqrcode);
            // var params=new URLSearchParams();
            // params.append('params',this.runsets[this.selectedrunset]['params']);
            // params.append('params','1,2,3');
            this.$message({
                dangerouslyUseHTMLString: true,
                showClose:true,
                duration:0,
                message: '<img src='+config.hostdev+'/v1/streaming/simulation/runtaskset/qrcode/'+parmasqrcode+'>'
            });
            // this.$http.post(config.hostdev+'/v1/streaming/simulation/runtaskset/qrcode',params).then(response=>{
            // },response=>{
            //     this.$message('fail to save run task set');
            // });
        },
        clickstreamingtab:function(){
            console.log(this.streamingtab);
            if(this.streamingtab=="tasks"){
            console.log('load');
            this.tasksdata=[];
            this.loadtasks();
            }
        },
        submitruntaskset:function(){
            if(this.runname==''){
                this.$message('Please input name');
            }
            else if(this.runparams==''){
                this.$message('Please input params');
            }
            else{
                var params0=new URLSearchParams();
                console.log(this.runtaskid);
                console.log(this.tasksdata[0]);
                console.log(this.taskset[this.runtaskid]);
                console.log(this.runparams);
                params0.append('run_task_set_name',this.runname);
                params0.append('task_set',this.runtaskname);
                params0.append('start_id',this.tasksdata[0].id+1);
                params0.append('end_id',this.tasksdata[0].id+1+this.taskset[this.runtaskid]['end_id']-this.taskset[this.runtaskid]['start_id']);
                params0.append('params',this.runparams);
                this.$http.post(config.hostdev+'/v1/streaming/simulation/runtaskset',params0).then(response=>{
                    var runsets=response.data;
                },response=>{
                    this.$message('fail to save run task set');
                });
                for(var i=this.taskset[this.runtaskid]['start_id'];i<this.taskset[this.runtaskid]['end_id']+1;i++){
                    this.$http.get(config.hostdev+'/v1/streaming/simulation/task/'+i.toString()).then(response=>{
                        var response_value=response.data["value"];
                        var params=new URLSearchParams();
                        params.append('task_name',response_value['task_name']);
                        params.append('preset_name',response_value['preset_name']);
                        params.append('sample_name',response_value['sample_name']);
                        params.append('platform_id',response_value['platform_id']);
                        params.append('overall_time',response_value['overall_time']);
                        params.append('bandwidth_preset',response_value['bandwidth_preset']);
                        params.append('content_stream',response_value['content_stream']);
                        params.append('ad_breaks',response_value['ad_breaks']);
                        this.$http.post(config.hostdev+'/v1/streaming/simulation/task',params).then(response=>{
                            if(JSON.parse(response.data)['status']=='success' && i==this.taskset[this.runtaskid]['end_id']){
                                this.tasksdata=[];
                                this.loadtasks();
                            }
                        },response=>{
                            this.$message(JSON.parse(response.data)['message']);
                        });
                    },response=>{
                        this.$message('fail to get streaming data');
                    });
                }
                this.RunVisible=false;
            }
        },
        previouspoint:function(canvasflag){
            this.clickcanvas("previouspoint",canvasflag);
        },
        nextpoint:function(canvasflag){
            this.clickcanvas("nextpoint",canvasflag);
        },
        previous:function(canvasflag){
            this.clickcanvas("previous",canvasflag);
        },
        next:function(canvasflag){
            this.clickcanvas("next",canvasflag);
        },
        changefps:function(){
            console.log(this.fps);
        },
        changesubsample:function(){
            console.log(this.nsubsample);
        },
        showsetsummary:function(){
            this.sessionSummaries=[];
            for(var i=this.runsets[this.selectedrunset]['start_id'];i<this.runsets[this.selectedrunset]['end_id']+1;i++){
                this.$http.get(config.hostdev+'/v1/streaming/simulation/task/'+i.toString()).then(response=>{
                    var response_value=response.data["value"];
                    console.log(response_value);
                    this.generateSessionSummary(response_value);
                },response=>{
                    this.$message('fail to get streaming data');
                });
            }
            var taskLink=`${config.hostdev}`;
            var st=0;
            var sb=0;
            var ab=0;
            var bs=0;
            var abl=0;
            var rc=0;
            var rt=0;
            setTimeout(() => {
                for(var i=0;i<this.sessionSummaries.length;i++){
                    st=st+this.sessionSummaries[i]['startup_time'];
                    sb=sb+parseFloat(this.sessionSummaries[i]['startup_bitrate']);
                    ab=ab+parseFloat(this.sessionSummaries[i]['average_bitrate']);
                    bs=bs+this.sessionSummaries[i]['bitrate_switches'];
                    abl=abl+parseFloat(this.sessionSummaries[i]['avg_buffer_length']);
                    rc=rc+this.sessionSummaries[i]['rebuffer_count'];
                    rt=rt+this.sessionSummaries[i]['rebuffer_time'];
                }
                this.sessionSummaries.push({
                    'task_name': 'Average',
                    'task_link': taskLink,
                    'startup_time': (st/this.sessionSummaries.length).toFixed(2),
                    'startup_bitrate': (sb/this.sessionSummaries.length).toFixed(2),
                    'average_bitrate': (ab/this.sessionSummaries.length).toFixed(2),
                    'bitrate_switches': (bs/this.sessionSummaries.length).toFixed(2),
                    'avg_buffer_length': (abl/this.sessionSummaries.length).toFixed(2),
                    'rebuffer_count': (rc/this.sessionSummaries.length).toFixed(2),
                    'rebuffer_time': (rt/this.sessionSummaries.length).toFixed(2),
                });
            },1200);
        },
        tasksummary:function(setname){
            this.sessionSummaries=[];
            var params=new URLSearchParams();
            params.append('task_set',setname);
            this.$http.post(config.hostdev+'/v1/streaming/simulation/selectruntaskset',params).then(response=>{
                this.runsets=JSON.parse(response.data)['value'];
		        this.options=[];
                for(var i=0;i<this.runsets.length;i++){
                    // var optionvalue=this.runsets[i]['start_id']+'_'+this.runsets[i]['end_id'];
                    // console.log(optionvalue);
                    this.options.push({value:i.toString(),'label':this.runsets[i]['run_task_set_name']});
                }
                this.RunTaskSetVisible=true;
            },response=>{
                this.$message('fail to select task set');
            });
            
        },
        runtask:function(runtaskid,runtaskname){
            this.RunVisible=true;
            this.runtaskid=runtaskid;
            this.runtaskname=runtaskname;
	    this.runname='';
	    this.runparams='';
        },
        gettaskset:function(){
            this.$http.get(config.hostdev+'/v1/streaming/simulation/taskset').then(response=>{
                var sets=JSON.parse(response.data)['value'];
                for(var i=0;i<sets.length;i++){
                    this.taskset.push({'id':sets[i]['id'],'rowid':i,'name':sets[i]['set_name'],'start_id':sets[i]['start_id'],'end_id':sets[i]['end_id']});
                }
                console.log(this.taskset);
            },response=>{
                this.$message('fail to get task set');
            })
        },
        submittaskset:function(){
            if(this.tasksetname==''){
                this.$message('Please input task set name');
            }
            else if(this.setstartid==''){
                this.$message('Please input start id');
            }
            else if(this.setendid==''){
                this.$message('Please input end id');
            }
            else{
                var params=new URLSearchParams();
                params.append('set_name',this.tasksetname);
                params.append('start_id',this.setstartid);
                params.append('end_id',this.setendid);
                this.$http.post(config.hostdev+'/v1/streaming/simulation/taskset',params).then(response=>{
                    var sets=response.data;
                    console.log(sets);
                    this.AddTaskSetVisible=false;
                    this.taskset=[];
                    this.gettaskset();
                },response=>{
                    this.$message('fail to save task set');
                });
            }
        },
        addtaskset:function(){
            this.AddTaskSetVisible=true;
        },
        closechoosedir:function(){
            this.fileroot=choosefileiframe.clickconfirm();
            this.filerootstate='Choose';
            this.divfileVisible=false;
        },
        closechooseasset:function(){
            this.assetdirstate='Choose Remote Dir';
            this.divassetVisible=false;
            this.assetresult=true;
            this.assetfilefolder=assetiframe.window.clickconfirm();
            // this.searchremotedir = true;
        },

        selectalltask:function(){
            if(this.taskall==false){
                // this.presetall=false;
                this.checkedtasks=[];
            }
            else{
                // this.presetall=true;
                for(var i=0;i<this.tasksdata.length;i++){
                    this.checkedtasks.push(this.tasksdata[i].id);
                }
            }
        },
        selectallpreset:function(){
            if(this.presetall==false){
                // this.presetall=false;
                this.checkedpresets=[];
            }
            else{
                // this.presetall=true;
                for(var i=0;i<this.presetdata.length;i++){
                    this.checkedpresets.push(this.presetdata[i].id);
                }
            }
        },
        importtasksucess:function(file,filelist){
            this.$http.get(filelist.url).then(response=>{
                var tasks=response.data;
                for(var i=0;i<tasks.length;i++){
                    var postparams=new URLSearchParams();
                    postparams.append('task_name',tasks[i]['task_name']);
                    postparams.append('preset_name',tasks[i]['preset_name']);
                    postparams.append('sample_name',tasks[i]['sample_name']);
                    postparams.append('platform_id',tasks[i]['platform_id']);
                    postparams.append('overall_time',tasks[i]['overall_time']);
                    if(tasks[i].hasOwnProperty("startup_time")){
                        postparams.append('startup_time',tasks[i]['startup_time']);
                    }                    
                    postparams.append('bandwidth_preset',tasks[i]['bandwidth_preset']);
                    postparams.append('content_stream',tasks[i]['content_stream']);
                    postparams.append('ad_breaks',tasks[i]['ad_breaks']);
                    if(tasks[i].hasOwnProperty("network_throughput")){
                        postparams.append('network_throughput',tasks[i]['network_throughput']);
                    }
                    if(tasks[i].hasOwnProperty("bandwidth_estimation")){
                        postparams.append('bandwidth_estimation',tasks[i]['bandwidth_estimation']);
                    }
                    if(tasks[i].hasOwnProperty("actual_bandwidth")){
                        postparams.append('actual_bandwidth',tasks[i]['actual_bandwidth']);
                    } 
                    if(tasks[i].hasOwnProperty("buffer_length")){
                        postparams.append('buffer_length',tasks[i]['buffer_length']);
                    } 
                    if(tasks[i].hasOwnProperty("layer_bitrate")){
                        postparams.append('layer_bitrate',tasks[i]['layer_bitrate']);
                    } 
                    if(tasks[i].hasOwnProperty("download_bitrate")){
                        postparams.append('download_bitrate',tasks[i]['download_bitrate']);
                    } 
                    if(tasks[i].hasOwnProperty("player_event")){
                        postparams.append('player_event',tasks[i]['player_event']);
                    } 
                    if(tasks[i].hasOwnProperty("cpu_usage")){
                        postparams.append('cpu_usage',tasks[i]['cpu_usage']);
                    } 
                    if(tasks[i].hasOwnProperty("mem_usage")){
                        postparams.append('mem_usage',tasks[i]['mem_usage']);
                    } 
                    this.$http.post(config.hostdev+'/v1/streaming/simulation/task',postparams).then(response=>{
                        if(JSON.parse(response.data)['status']=='success'){
                            console.log('import task');
                        }
                        else{
                            this.$message(JSON.parse(response.data)['message']);
                        }
                    },response=>{
                        this.$message('fail to import task');
                    });
                }
                this.tasksdata=[];
                this.loadtasks();
            },response=>{
                this.$message('fail to get file');
                })
        },

        importpresetsucess:function(file,filelist){
            // console.log(filelist.raw);
            this.$http.get(filelist.url).then(response=>{
                var presets=response.data;
                for(var i=0;i<presets.length;i++){
                    var postparams=new URLSearchParams();
                    postparams.append('preset_name',presets[i]['preset_name']);
                    postparams.append('bandwidth_preset',presets[i]['bandwidth_preset']);
                    this.$http.post(config.hostdev+'/v1/streaming/bandwidth/preset',postparams).then(response=>{
                        if(JSON.parse(response.data)['status']=='success'){
                            console.log('import preset');
                            this.presetdata=[];
                            this.loadpreset();
                        }
                        else{
                            this.$message(JSON.parse(response.data)['message']);
                        }
                    },response=>{
                        this.$message('fail to import task');
                    });
                }
            },response=>{
                this.$message('fail to get file');
            })
        },
        uploadmetadatajson:function(file,filelist){
            this.$http.get(filelist.url).then(response=>{
                var metadata=response.data;
                var non_ad_time_intervals=metadata['non_ad_time_intervals'];
                var ref_start_end='';
                var totaltime=0;
                for(var i=0;i<non_ad_time_intervals.length;i++){
                    ref_start_end+=non_ad_time_intervals[i][0]+','+non_ad_time_intervals[i][1];
                    if(i!=non_ad_time_intervals.length-1){
                        ref_start_end+=';';
                    }
                    totaltime=totaltime+non_ad_time_intervals[i][1]-non_ad_time_intervals[i][0];
                }
                this.refse=ref_start_end;
                var dis_start=parseFloat(metadata['preroll']['preroll-duration']);
                var dis_end=dis_start+parseFloat(totaltime);
                this.disse=dis_start.toString()+','+dis_end.toString();
            },response=>{
                this.$message('fail to upload metadata.json');
            })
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
        //         this.$http.post(config.hostdev+'/v1/streaming/simulation/importfile',params).then(response=>{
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
        previewpreset:function(){
            this.$http.get(config.hostdev+'/v1/streaming/bandwidth/preset/'+this.preset_id.toString()).then(response=>{
                var preset=JSON.parse(response.data)['value'];
                this.previewname=preset['preset_name'];
                var ab=JSON.parse(preset['bandwidth_preset']);
                var actual_bandwidth=[];
                var ab_y=[];
                var last_ab=ab[0]['value'];
                var xMax=ab[0]['time'];
                actual_bandwidth.push([0,last_ab]);
                for(var i=0;i<ab.length;i++){
                    actual_bandwidth.push([xMax-0.01,last_ab])
                    actual_bandwidth.push([xMax,ab[i]['value']]);
                    if(i!=ab.length-1){
                        xMax+=ab[i+1]['time'];
                    }
                    ab_y.push(ab[i]['value']);
                    last_ab=ab[i]['value'];
                }
                actual_bandwidth.push([xMax+ab[ab.length-1]['time'],ab[ab.length-1]['value']]);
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
                var maxab=Math.max.apply(Math,ab_y);
                var y0Max = Math.max(maxab);
                const actualBandwidthSeries = {
                    name:'Actual Bandwidth',
                    type:'line',
                    data:actual_bandwidth,
                    itemStyle:{
                        normal:{
                            color:'rgba(227,74,111,1)',
                        }
                    },
                    symbol:'none',
                };
                var option1 = {
                    tooltip : {
                        trigger: 'axis',
                        showDelay: 0             // 显示延迟，添加显示延迟可以避免频繁切换，单位ms
                    },
                    toolbox: {
                        show:false,
                    },
                    dataZoom : {
                        show : true,
                        realtime: true,
                        start : 0,
                        end : 100,
                        y:390,
                    },
                    grid:{
                        width:'700px',
                        height:'300px'
                    },
                    xAxis : [
                        {
                            // type:'category',
                            type:'value',
                            // min: 0,
                            // max: xMax + 10000,
                        }
                    ],
                    yAxis : [
                        {
                            type : 'value',
                            postion:'left',
                            min: -(y0Max / 20),
                            max: y0Max + 1000,
                            axisLabel : {
                                formatter: '{value} kbps'
                            }
                        }
                    ],
                    series : actualBandwidthSeries
                };
                setTimeout(() => {
                    var bitrateechart = this.$echarts.init(document.getElementById("previewid"));
                    bitrateechart.setOption(option1);
                },500);
                this.PreviewVisible=true;
            },response=>{
                this.$message('fail to preview preset');
            })
        },
        // closetaskimport:function(){
        //     this.importtaskdialog=false;
        //     this.taskfile=taskiframe.window.document.getElementById('taskbutton').name; 
        //     //this.taskfile='/large/task1.json';
        //     var params=new URLSearchParams();
        //     params.append('filepath',this.taskfile);
        //     this.$http.post(config.hostdev+'/v1/streaming/simulation/importfile',params).then(response=>{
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
        //             this.$http.post(config.hostdev+'/v1/streaming/simulation/task',postparams).then(response=>{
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
        savejson:function(content,filename){
            var a = document.createElement('a');
            a.setAttribute('href', 'data:text/plain;charset=utf-u,'+encodeURIComponent(content));
            a.setAttribute('download', filename);
            a.click()
        },
        exporttask:function(){
            var jsonobj=[];
            var tasksid=''
            for(var i=0;i<this.checkedtasks.length;i++){
                tasksid+=this.checkedtasks[i].toString()
                if(i!=this.checkedtasks.length-1){
                    tasksid+=','
                }
            }
            var params=new URLSearchParams();
            params.append('task_id',tasksid);
            this.$http.post(config.hostdev+'/v1/streaming/simulation/exporttasks',params).then(response=>{
                var task=response.data;
                this.savejson(JSON.stringify(task),'task.json');
            },response=>{
                this.$message('fail to export task');
            })
            // for(var i=0;i<this.checkedtasks.length;i++){
            //     var task='';
            //     this.$http.get(config.hostdev+'/v1/streaming/simulation/task/'+this.checkedtasks[i].toString()).then(response=>{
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
        //     this.$http.post(config.hostdev+'/v1/streaming/simulation/importfile',params).then(response=>{
        //         var presets=JSON.parse(response.data);
        //         console.log(presets);
        //         for(var i=0;i<presets.length;i++){
        //             var postparams=new URLSearchParams();
        //             postparams.append('preset_name',presets[i]['preset_name']);
        //             postparams.append('bandwidth_preset',presets[i]['bandwidth_preset']);
        //             this.$http.post(config.hostdev+'/v1/streaming/bandwidth/preset',postparams).then(response=>{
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
        exportpreset:function(){
            var jsonobj=[];
            var presetsid=''
            for(var i=0;i<this.checkedpresets.length;i++){
                presetsid+=this.checkedpresets[i].toString()
                if(i!=this.checkedpresets.length-1){
                    presetsid+=','
                }
            }
            var params=new URLSearchParams();
            params.append('preset_id',presetsid);
            this.$http.post(config.hostdev+'/v1/streaming/simulation/exportpresets',params).then(response=>{
                var preset=response.data;
                this.savejson(JSON.stringify(preset),'preset.json');
            },response=>{
                this.$message('fail to export preset');
            });
            // for(var i=0;i<this.checkedpresets.length;i++){
            //     var preset='';
            //     this.$http.get(config.hostdev+'/v1/streaming/bandwidth/preset/'+this.checkedpresets[i].toString()).then(response=>{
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
        showchoosefile:function(){
            if(this.divfileVisible==false){
                this.fileroot='/large';
            }
            this.divfileVisible=true;
        },
        showchooseasset:function(){
            if(this.divassetVisible==false){
                this.assetfilefolder='/large';
            }
            this.divassetVisible=true;
            this.assetresult=false;
        },
        geturl:function(id){
            var thisurl=config.hostdev+'/view/compare/asset/'+id.toString();
            
            this.$alert(thisurl,'',{
                //confirmButtonText:'Go',
                cancelButtonText:'Cancel',
            });
        },
        visualizetasks:function(){
            let chain = Promise.resolve();
            this.sessionSummaries = [];
            this.checkedtasks.forEach(taskId => {
                chain = chain
                    .catch(e => {})
                    .then(() => {
                        return this.drawbitchart(taskId);
                    });
            });
            var taskLink=`${config.hostdev}`;
            var st=0;
            var sb=0;
            var ab=0;
            var bs=0;
            var abl=0;
            var rc=0;
            var rt=0;
            setTimeout(() => {
                for(var i=0;i<this.sessionSummaries.length;i++){
                    st=st+this.sessionSummaries[i]['startup_time'];
                    sb=sb+parseFloat(this.sessionSummaries[i]['startup_bitrate']);
                    ab=ab+parseFloat(this.sessionSummaries[i]['average_bitrate']);
                    bs=bs+this.sessionSummaries[i]['bitrate_switches'];
                    abl=abl+parseFloat(this.sessionSummaries[i]['avg_buffer_length']);
                    rc=rc+this.sessionSummaries[i]['rebuffer_count'];
                    rt=rt+this.sessionSummaries[i]['rebuffer_time'];
                }
                this.sessionSummaries.push({
                    'task_name': 'Average',
                    'task_link': taskLink,
                    'startup_time': (st/this.sessionSummaries.length).toFixed(2),
                    'startup_bitrate': (sb/this.sessionSummaries.length).toFixed(2),
                    'average_bitrate': (ab/this.sessionSummaries.length).toFixed(2),
                    'bitrate_switches': (bs/this.sessionSummaries.length).toFixed(2),
                    'avg_buffer_length': (abl/this.sessionSummaries.length).toFixed(2),
                    'rebuffer_count': (rc/this.sessionSummaries.length).toFixed(2),
                    'rebuffer_time': (rt/this.sessionSummaries.length).toFixed(2),
                });
            },1000);
        },
        drawsinglechart:function(singletaskId){
            this.checkedtasks=[];
            this.checkedtasks.push(singletaskId);
            this.sessionSummaries=[];
            this.drawbitchart(singletaskId);
        },
        addpreset:function(){
            this.PresetVisible=true;
            this.preset_actual='';
            this.preset_name='';
            this.presetflag='add';
        },
        addsample:function(){
            this.SampleVisible=true;
            this.sample_ad='';
            this.sample_content='';
            this.sample_name='';
        },
        submitpreset:function(){
            var params=new URLSearchParams();
            params.append('bandwidth_preset',this.preset_actual);
            params.append('preset_name',this.preset_name);
            if(this.presetflag=='add'){
                this.$http.post(config.hostdev+'/v1/streaming/bandwidth/preset',params).then(response=>{
                    if(JSON.parse(response.data)['status']=='success'){
                        this.presetdata=[];
                        this.loadpreset();
                        this.PresetVisible=false;
                    }
                    else{
                        this.$message(JSON.parse(response.data)['message']);
                    }
                },response=>{
                    this.$message('fail to add preset');
                })
            }
            else{
                params.append('id',this.preset_id);
                this.$http.put(config.hostdev+'/v1/streaming/bandwidth/preset',params).then(response=>{
                    if(JSON.parse(response.data)['status']=='success'){
                        this.$message({message:'edit sucessfully',type:'success'});
                        this.presetdata=[];
                        this.loadpreset();
                        this.PresetVisible=false;
                        this.presetflag='add';
                    }
                    else{
                        this.$message(JSON.parse(response.data)['message']);
                    }
                },response=>{
                    this.$message('fail to edit preset');
                })
            }
        },
        deletepreset:function(presetid){
            var params=new URLSearchParams();
            console.log(presetid);
            params.append('id',presetid);
            this.$http.delete(config.hostdev+'/v1/streaming/bandwidth/preset',{data:params}).then(response=>{
                if(JSON.parse(response.data)['status']=='success'){
                    this.presetdata=[];
                    this.loadpreset();
                }
                else{
                    this.$message(JSON.parse(response.data)['message']);
                }
            },response=>{
                this.$message('fail to delete preset');
            })
        },
        editpreset:function(id,actual_bandwidth,name){
            this.preset_actual=actual_bandwidth;
            this.preset_name=name;
            this.PresetVisible=true;
            this.presetflag='edit';
            this.preset_id=id;
        },
        submitsample:function(){
            var params=new URLSearchParams();
            params.append('ad_breaks',this.sample_ad);
            params.append('content_stream',this.sample_content);
            params.append('sample_name',this.sample_name);
            if(this.sampleflag=="add"){
                this.$http.post(config.hostdev+'/v1/streaming/simulation/sample',params).then(response=>{
                    if(JSON.parse(response.data)['status']=='success'){
                        this.sampledata=[];
                        this.loadsample();
                        this.SampleVisible=false;
                    }
                    else{
                        this.$message(JSON.parse(response.data)['message']);
                    }
                },response=>{
                    this.$message('fail to add sample');
                })
            }
            else{
                params.append('id',this.sample_id);
                this.$http.put(config.hostdev+'/v1/streaming/simulation/sample',params).then(response=>{
                    if(JSON.parse(response.data)['status']=='success'){
                        this.$message({message:'edit sucessfully',type:'success'});
                        this.sampledata=[];
                        this.loadsample();
                        this.SampleVisible=false;
                        this.sampleflag='add';
                    }
                    else{
                        this.$message(JSON.parse(response.data)['message']);
                    }
                },response=>{
                    this.$message('fail to edit sample');
                })
            }
        },
        deletesample:function(sampleid){
            var params=new URLSearchParams();
            params.append('id',sampleid);
            this.$http.delete(config.hostdev+'/v1/streaming/simulation/sample',{data:params}).then(response=>{
                if(JSON.parse(response.data)['status']=='success'){
                    this.sampledata=[];
                    this.loadsample();
                }
                else{
                    this.$message(JSON.parse(response.data)['message']);
                }
            },response=>{
                this.$message('fail to delete sample');
            })
        },
        editsample:function(id,ad_breaks,content_stream,name){
            this.sample_id=id;
            this.sample_name=name;
            this.sample_ad=ad_breaks;
            this.sample_content=content_stream;
            this.SampleVisible=true;
            this.sampleflag='edit';
        },
        loadpreset:function(){
            this.$http.get(config.hostdev+'/v1/streaming/bandwidth/preset').then(response=>{
                var response_value=JSON.parse(response.data)["value"];
                for(var i=0;i<response_value.length;i++){
                    this.presetdata.push({id:response_value[i]['id'],name:response_value[i]['preset_name'],actual_bandwidth:response_value[i]['bandwidth_preset']});
                }
            },response=>{
                this.$message('fail to load presets');
            })
        },

        loadsample:function(){
            this.$http.get(config.hostdev+'/v1/streaming/simulation/sample').then(response=>{
                var response_value=JSON.parse(response.data)["value"];
                for(var i=0;i<response_value.length;i++){
                    this.sampledata.push({id:response_value[i]['id'],name:response_value[i]['sample_name'],content_stream:response_value[i]['content_stream'],ad_breaks:response_value[i]['ad_breaks']});
                }
            },response=>{
                this.$message('fail to load presets');
            })
        },

        deletetask:function(id){
            var params=new URLSearchParams();
            params.append('id',id);
            this.$http.delete(config.hostdev+'/v1/streaming/simulation/task',{data:params}).then(response=>{
                if(JSON.parse(response.data)['status']=='success'){
                    this.tasksdata=[];
                    this.loadtasks();
                }
                else{
                    this.$message(JSON.parse(response.data)['message']);
                }
            },response=>{
                this.$message('fail to delete task');
            })
        },
        edittask:function(id,name,preset,sample,platform){
            this.edittaskid=id;
            this.tasksubmitway='edit';
            this.task_name=name;
            this.selectedpreset=parseInt(preset);
            this.selectedsample=parseInt(sample);
            this.selectedplatform=platform;
            this.TaskVisible=true;
        },
        duplicatetask:function(preset,sample,platform){
            this.tasksubmitway='new';
            this.selectedpreset=parseInt(preset);
            this.selectedsample=parseInt(sample);
            this.selectedplatform=platform;
            this.TaskVisible=true;
        },
        showqr:function(id){
            this.$message({
                dangerouslyUseHTMLString: true,
                showClose:true,
                duration:0,
                message: '<img src='+config.hostdev+'/v1/streaming/simulation/qrcode/'+id.toString()+'>'
            });
            // this.$http.get(config.hostdev+'/v1/streaming/simulation/qrcode/'+id.toString()).then(response=>{
                
            // },response=>{
            //     this.$message('fail to load QR code');
            // });
        },
        submittask:function(){
            var params=new URLSearchParams();
            params.append('task_name',this.task_name);
            params.append('platform_id',this.selectedplatform);
            params.append('preset_name',this.selectedpreset);
            params.append('sample_name',this.selectedsample);
            var overall_time=0;
            for(var i=0;i<this.presetdata.length;i++){
                if(this.presetdata[i]['id']==this.selectedpreset){
                    for(var j=0;j<JSON.parse(this.presetdata[i]['actual_bandwidth']).length;j++){
                        overall_time=overall_time+JSON.parse(this.presetdata[i]['actual_bandwidth'])[j]['time'];
                    }
                    params.append('overall_time',overall_time);
                    params.append('bandwidth_preset',this.presetdata[i]['actual_bandwidth']);
                    console.log(overall_time);
                    break;
                }
            }
            for(var i=0;i<this.sampledata.length;i++){
                if(this.sampledata[i]['id']==this.selectedsample){
                    params.append('content_stream',this.sampledata[i]['content_stream']);
                    params.append('ad_breaks',this.sampledata[i]['ad_breaks']);
                    console.log(this.sampledata[i]['content_stream']);
                    console.log(this.sampledata[i]['ad_breaks']);
                    break;
                }
            }
            if(this.tasksubmitway=='new'){
                this.$http.post(config.hostdev+'/v1/streaming/simulation/task',params).then(response=>{
                    if(JSON.parse(response.data)['status']=='success'){
                        this.tasksdata=[];
                        this.loadtasks();
                        this.TaskVisible=false;
                    }
                    else{
                        this.$message(JSON.parse(response.data)['message']);
                    }
                },response=>{
                    this.$message('fail to add task');
                });
            }
            else{
                params.append('id',this.edittaskid);
                this.$http.put(config.hostdev+'/v1/streaming/simulation/task',params).then(response=>{
                    if(JSON.parse(response.data)['status']=='success'){
                        this.tasksdata=[];
                        this.loadtasks();
                        this.TaskVisible=false;
                    }
                    else{
                        this.$message(JSON.parse(response.data)['message']);
                    }
                },response=>{
                    this.$message('fail to edit task');
                });
            }
        },
        addtask:function(){
            this.tasksubmitway='new';
            this.task_name='';
            this.selectedpreset='';
            this.selectedsample='';
            this.selectedplatform='';
            this.TaskVisible=true;
        },
        loadtasks:function(){
            this.$http.get(config.hostdev+'/v1/streaming/simulation/task').then(response=>{
                var response_value=JSON.parse(response.data)["value"];
                for(var i=response_value.length-1;i>=0;i--){
                    this.tasksdata.push({id:response_value[i]['id'],name:response_value[i]['task_name'],preset_name:response_value[i]['preset_name'],sample_name:response_value[i]['sample_name'],platform_id:response_value[i]['platform_id'],overall_time:response_value[i]['overall_time'],content_stream:response_value[i]['content_stream']});
                }
            },response=>{
                this.$message('fail to load tasks');
            })            
        },

        generateSessionSummary: function(response_value) {
            //var be=JSON.parse(response_value['bandwidth_estimation']);
            //var ab=JSON.parse(response_value['actual_bandwidth']);
            var vl=JSON.parse(response_value['layer_bitrate']);
            var bl=JSON.parse(response_value['buffer_length']);
           // var m=JSON.parse(response_value['mem_usage']);
           // var c=JSON.parse(response_value['cpu_usage']);
            var p=JSON.parse(response_value['player_event']);
            var startupTime = JSON.parse(response_value['startup_time']);
            var startupBitrate = 0;
            var bitrateSum = 0;
            var bitrateSwitches = 0;
            var lastBitrate = -1;
            var lastTime = 0;
            var totalTime = 0;
            for (let i = 0;i < vl.length;i++) {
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
            for (let i = 0;i < bl.length;i++) {
                bufferLengthSum += parseInt(bl[i].value);
            }
            var rebufferCount = 0;
            var rebufferTime = 0;
            var lastPlayerEvent = '';
            lastTime = 0;
            var curRebufferTime = 0;
            for (let i = 0;i < p.length;i++) {
                if (p[i].value == 'playing') {
                    if (curRebufferTime > 0) {
                        curRebufferTime = 0;
                    }
                } else if (p[i].value == 'rebuffering') {
                    if (lastPlayerEvent != 'rebuffering') {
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
            const taskLink = `${config.hostdev}/?menu=streaming&tab=task&taskId=${response_value['id']}`;
            this.sessionSummaries.push({
                'task_name': response_value['task_name'],
                'task_link': taskLink,
                'startup_time': startupTime,
                'startup_bitrate': startupBitrate,
                'average_bitrate': (bitrateSum / totalTime).toFixed(2),
                'bitrate_switches': bitrateSwitches,
                'avg_buffer_length': (bufferLengthSum / bl.length).toFixed(2),
                'rebuffer_count': rebufferCount,
                'rebuffer_time': rebufferTime,
            });
        },

        showsummary:function(){
            this.sessionSummaries=[];
            for(var i=0;i<this.checkedtasks.length;i++){
                this.$http.get(config.hostdev+'/v1/streaming/simulation/task/'+this.checkedtasks[i].toString()).then(response=>{
                    var response_value=response.data["value"];
                    console.log(response_value);
                    this.generateSessionSummary(response_value);
                },response=>{
                    this.$message('fail to get streaming data');
                });
            }
            var taskLink=`${config.hostdev}`;
            var st=0;
            var sb=0;
            var ab=0;
            var bs=0;
            var abl=0;
            var rc=0;
            var rt=0;
            setTimeout(() => {
                for(var i=0;i<this.sessionSummaries.length;i++){
                    st=st+this.sessionSummaries[i]['startup_time'];
                    sb=sb+this.sessionSummaries[i]['startup_bitrate'];
                    ab=ab+parseFloat(this.sessionSummaries[i]['average_bitrate']);
                    bs=bs+this.sessionSummaries[i]['bitrate_switches'];
                    abl=abl+parseFloat(this.sessionSummaries[i]['avg_buffer_length']);
                    rc=rc+this.sessionSummaries[i]['rebuffer_count'];
                    rt=rt+this.sessionSummaries[i]['rebuffer_time'];
                }
                this.sessionSummaries.push({
                    'task_name': 'Average',
                    'task_link': taskLink,
                    'startup_time': (st/this.sessionSummaries.length).toFixed(2),
                    'startup_bitrate': (sb/this.sessionSummaries.length).toFixed(2),
                    'average_bitrate': (ab/this.sessionSummaries.length).toFixed(2),
                    'bitrate_switches': (bs/this.sessionSummaries.length).toFixed(2),
                    'avg_buffer_length': (abl/this.sessionSummaries.length).toFixed(2),
                    'rebuffer_count': (rc/this.sessionSummaries.length).toFixed(2),
                    'rebuffer_time': (rt/this.sessionSummaries.length).toFixed(2),
                });
                this.SummaryVisible=true;
            },1000);
        },

        drawbitchart:function(id){
            return this.$http.get(config.hostdev+'/v1/streaming/simulation/task/'+id.toString()).then(response=>{
                var infostring='';
                var response_value=response.data["value"];
                const chartId = 'echart' + this.sessionSummaries.length;
                var be=JSON.parse(response_value['bandwidth_estimation']);
                var ab=JSON.parse(response_value['actual_bandwidth']);
                var vl=JSON.parse(response_value['layer_bitrate']);
                var bl=JSON.parse(response_value['buffer_length']);
                var m=JSON.parse(response_value['mem_usage']);
                var c=JSON.parse(response_value['cpu_usage']);
                var p=JSON.parse(response_value['player_event']);
                var bp=JSON.parse(response_value['bandwidth_preset']);
                var db=JSON.parse(response_value['download_bitrate']);
                // var r=JSON.parse(response_value['player_event']);
            // });
            // this.$http.get(config.hostdev+'/streamingdata').then(response=>{
                // var be=response.data['bandwidth_estimation'];
                // var ab=response.data['actual_bandwidth'];
                // var vl=response.data['video_layer'];
                // var bl=response.data['buffer_length'];
                // var m=response.data['memory'];
                // var c=response.data['cpu'];
                // var p=response.data['playing'];
                // var r=response.data['rebuffering'];
                var bandwidth_preset=[];
                var bandwidth_estimation=[];
                var actual_bandwidth=[];
                var video_layer=[];
                var buffer_length=[];
                var memory=[];
                var cpu=[];
                var playing=[];
                var rebuffering=[];
                var bp_y=[];
                var bl_y=[];
                var be_y=[];
                var ab_y=[];
                var vl_y=[];
                var m_y=[];
                var c_y=[];
                var download_bitrate=[];

                if(bp==null || bp==[]){
                    infostring=infostring+'no data in bandwidth_preset'+'\n';
                }
                if(be==null || be==[]){
                    infostring=infostring+'no data in bandwidth_estimation'+'\n';
                }
                else{
                    var last_be=be[0]['value'];
                }
                if(ab==null ||ab==[]){
                    infostring=infostring+', actual_bandwidth'+'\n';
                }
                else{
                    var last_ab=ab[0]['value'];
                }
                if(vl==null || vl==[]){
                    infostring=infostring+',layer_bitrate'+'\n';
                }
                else{
                    var last_vl=vl[0]['value'];
                }
                if(bl==null || bl==[]){
                    infostring=infostring+',buffer_length'+'\n';
                }
                if(m==null || m==[]){
                    infostring=infostring+',mem_usage'+'\n';
                }
                if(c==null || c==[]){
                    infostring=infostring+',cpu_usage'+'\n';
                }
                if(p==null || p==[]){
                    infostring=infostring+',player_event'+'\n';
                }
                else{
                    var last_p=0;
                    var last_r=0;
                    var now_p=0;
                    var now_r=0;
                    if(p[0]['value']=='playing'){
                        now_p=1;
                        now_r=0;
                        last_p=1;
                        last_r=0;
                    }
                    else if(p[0]['value']=='rebuffering'){
                        now_p=0;
                        now_r=1;
                        last_p=0;
                        last_r=1;
                    }
                    else{
                        now_p=0;
                        now_r=0;
                        last_p=0;
                        last_r=0;
                    }
                }
                if(infostring!=''){
                    this.$alert(infostring,'Alert',{
                        confirmButtonText:'OK',
                    });
                }
                else{
                    var timeSum = 0;
                    let xMax = 0;
                    for(var i=0;i<bp.length;i++){
                        bp_y.push(bp[i]['value']);
                        bandwidth_preset.push([timeSum, bp[i]['value']]);
                        timeSum += bp[i]['time'];
                        bandwidth_preset.push([timeSum, bp[i]['value']]);
                        xMax = Math.max(xMax, timeSum);
                    }
                    let downloadBitrateSeriesType = 'scatter';
                    const successLineStyle = {
                        color: '#3d9970',
                        opacity: .5,
                        width: 2,
                    };
                    const cancelLineStyle = {
                        color: '#ffdc00',
                        opacity: .5,
                        width: 2,
                    };
                    const errorLineStyle = {
                        color: '#ff4136',
                        opacity: .5,
                        width: 4,
                    };
                    for (var i = 0;i < db.length;i++) {
                        const val = db[i]['value'];
                        if (isNaN(parseInt(val))) {
                            downloadBitrateSeriesType = 'lines';
                            const j = JSON.parse(val);
                            let style;
                            if (j.endType == 'success') {
                                style = successLineStyle;
                            } else if (j.endType == 'cancel') {
                                style = cancelLineStyle;
                            } else if (j.endType == 'error') {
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
                            downloadBitrateSeriesType = 'scatter';
                            download_bitrate.push([db[i]['time'], val]);
                        }
                    }
                    for(var i=0;i<be.length;i++){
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
                        if(last_be!=be[i]['value']||last_ab!=ab[i]['value']||last_vl!=vl[i]['value']){
                            bandwidth_estimation.push([be[i]['time']-0.01,last_be]);
                            bandwidth_estimation.push([be[i]['time'],be[i]['value']]);
                            actual_bandwidth.push([ab[i]['time']-0.01,last_ab]);
                            actual_bandwidth.push([ab[i]['time'],ab[i]['value']]);
                            video_layer.push([vl[i]['time']-0.01,last_vl]);
                            video_layer.push([vl[i]['time'],vl[i]['value']]);
                        }
                        else{
                            bandwidth_estimation.push([be[i]['time'],be[i]['value']]);
                            actual_bandwidth.push([ab[i]['time'],ab[i]['value']]);
                            video_layer.push([vl[i]['time'],vl[i]['value']]);
                        }
                        if(p[i]['value']=='playing'){
                            now_p=1;
                            now_r=0;
                        }
                        else if(p[i]['value']=='rebuffering'){
                            now_p=0;
                            now_r=1;
                        }
                        else{
                            now_p=0;
                            now_r=0;
                        }
                        if(last_p!=now_p||last_r!=now_r){
                            playing.push([p[i]['time']-0.01,-last_p]);
                            playing.push([p[i]['time'],-now_p]);
                            rebuffering.push([p[i]['time']-0.01,-last_r]);
                            rebuffering.push([p[i]['time'],-now_r]);
                        }
                        else{
                            playing.push([p[i]['time'],-now_p]);
                            rebuffering.push([p[i]['time'],-now_r]);
                        }
                        last_be=be[i]['value'];
                        last_ab=ab[i]['value'];
                        last_vl=vl[i]['value'];
                        last_p=now_p;
                        last_r=now_r;
                        bl_y.push(bl[i]['value']);
                        be_y.push(be[i]['value']);
                        ab_y.push(ab[i]['value']);
                        vl_y.push(vl[i]['value']);
                        m_y.push(m[i]['value']);
                        c_y.push(c[i]['value']);
                        buffer_length.push([bl[i]['time'],bl[i]['value']]);
                        memory.push([m[i]['time'],m[i]['value']]);
                        cpu.push([c[i]['time'],c[i]['value']]);
                    }
                    var maxbp=Math.max.apply(Math,bp_y);
                    var maxbe=Math.max.apply(Math,be_y);
                    var maxab=Math.max.apply(Math,ab_y);
                    var maxvl=Math.max.apply(Math,vl_y);
                    var y0Max = Math.max(maxbp, maxbe, maxab, maxvl);
                    var min1=-Math.max.apply(Math,bl_y)/11;
                    min1=Math.round(min1*10)/10;
                    var maxm=Math.max.apply(Math,m_y);
                    var maxc=Math.max.apply(Math,c_y);
                    var min2=-Math.max(maxm,maxc)/11;
                    min2=Math.round(min2*10)/10;
                    const bandwidthPresetSeries = {
                        name:'Bandwidth Preset',
                        type:'line',
                        data:bandwidth_preset,
                        itemStyle:{
                            normal:{
                                color:'rgba(13,100,100,1)',
                            }
                        },
                        symbol:'none',
                    };
                    const bandwidthEstimationSeries = {
                                    name:'Bandwidth Estimation',
                                    type:'line',
                                    data:bandwidth_estimation,
                                    itemStyle:{
                                        normal:{
                                            color:'rgba(48,228,222,1)',
                                        }
                                    },
                                    symbol:'none',
                                };
                    const actualBandwidthSeries = {
                        name:'Actual Bandwidth',
                        type:'line',
                        data:actual_bandwidth,
                        itemStyle:{
                            normal:{
                                color:'rgba(227,74,111,1)',
                            }
                        },
                        symbol:'none',
                    };
                    let downloadBitrateSeries;
                    if (downloadBitrateSeriesType == 'scatter') {
                        downloadBitrateSeries = {
                            name:'Download Bitrate',
                            type: downloadBitrateSeriesType,
                            data:download_bitrate,
                            itemStyle:{
                                normal:{
                                    color:'rgba(182, 162, 222, 1)'
                                }
                            },
                            symbol: 'rectangle',
                            symbolSize: 4,
                        };
                    } else{
                        downloadBitrateSeries = {
                            name:'Download Bitrate',
                            type: downloadBitrateSeriesType,
                            coordinateSystem: 'cartesian2d',
                            data:download_bitrate,
                            itemStyle:{
                                normal:{
                                    color:'rgba(182, 162, 222, .6)',
                                    width: 3,
                                }
                            },
                            symbol: ['triangle', 'circle'],
                            symbolSize: 6,
                        };
                    }
                    const videoLayerSeries = {
                        name:'Video Layer',
                        type:'line',
                        data:video_layer,
                        itemStyle:{
                            normal:{
                                color:'rgba(244,192,152,1)',
                            }
                        },
                        symbol:'none',
                    };
                    const bufferLengthSeries = {
                        name:'Buffer Length',
                        type:'line',
                        yAxisIndex: 1,
                        itemStyle:{
                            normal:{
                                color: 'rgba(13,19,38,1)',
                                lineStyle:{
                                    type:'dot'
                                }
                            }
                        },
                        data:buffer_length,
                        symbol:'none',
                    };
                    const memorySeries = {
                        name:'Memory',
                        type:'line',
                        yAxisIndex: 2,
                        data:memory,
                        itemStyle:{
                            normal:{
                                color:'rgba(92,167,186,0.6)',
                                lineStyle:{
                                    width:1,
                                }
                            }
                        },
                        symbol:'none',
                    };
                    const cpuSeries = {
                        name:'CPU',
                        type:'line',
                        yAxisIndex: 2,
                        data:cpu,
                        itemStyle:{
                            normal:{
                                color:'rgba(0,90,171,0.6)',
                                lineStyle:{
                                    width:1,
                                }
                            }
                        },
                        symbol:'none',
                    };
                    const PlayingSeries = {
                        name:'Playing',
                        type:'line',
                        symbol:'none',
                        yAxisIndex:3,
                        data:playing,
                        itemStyle: {
                            normal: {
                                color:'rgba(174,221,129,1)',
                                areaStyle: {
                                    type: 'default',
                                }
                            }
                        },
                    };
                    const RebufferingSeries = {
                        name:'Rebuffering',
                        type:'line',
                        symbol:'none',
                        yAxisIndex:3,
                        data:rebuffering,
                        itemStyle: {
                            normal: {
                                color:'rgba(205,164,158,1)',
                                areaStyle: {
                                    type: 'default',
                                }
                            }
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
                            tooltip : {
                                trigger: 'axis',
                                showDelay: 0             // 显示延迟，添加显示延迟可以避免频繁切换，单位ms
                            },
                            legend: {
                                data:['Bandwidth Preset','Bandwidth Estimation','Actual Bandwidth','Download Bitrate',
                                      'Video Layer','Buffer Length','Memory','CPU','Playing','Rebuffering'],
                                //itemGap:10
                                itemWidth:10,
                                selected:{
                                    'Bandwidth Preset':true,
                                    'Bandwidth Estimation':true,
                                    'Actual Bandwidth':true,
                                    'Download Bitrate':true,
                                    'Video Layer':true,
                                    'Buffer Length':true,
                                    'Memory':false,
                                    'CPU':false,
                                    'Playing':false,
                                    'Rebuffering':true,
                                }
                            },
                            toolbox: {
                                show:false,
                            },
                            dataZoom : {
                                show : true,
                                realtime: true,
                                start : 0,
                                end : 100,
                                y:390,
                            },
                            grid:{
                                width:'700px',
                                height:'300px'
                            },
                            xAxis : [
                                {
                                    // type:'category',
                                    type:'value',
                                    min: 0,
                                    max: xMax + 10000,
                                }
                            ],
                            yAxis : [
                                {
                                    type : 'value',
                                    postion:'left',
                                    min: -(y0Max / 20),
                                    max: y0Max + 1000,
                                    axisLabel : {
                                        formatter: '{value} kbps'
                                    }
                                },
                                {
                                    type:'value',
                                    postion:'right',
                                    min:min1,
                                    axisLabel : {
                                        formatter: '{value}s'
                                    }
                                },
                                {
                                    type:'value',
                                    postion:'right',
                                    offset:38,
                                    min:min2,
                                    axisLabel : {
                                        formatter: '{value}%'
                                    }
                                },
                                {
                                    type:'value',
                                    show:false,
                                    max:10,
                                    min:-1,
                                }
                            ],
                            series : series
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
                        this.streamingtab='visualization';
                        window.scrollTo(0,0);

                        setTimeout(() => {
                            console.log("draw", chartId, option1);
                            var bitrateechart = this.$echarts.init(document.getElementById(chartId));
                            bitrateechart.setOption(option1);
                        },1000);
                }
            },response=>{
                this.$message('fail to get streaming data');
            });
        },

        Visualizedata:function(){
            // var usertags=this.checkedtag.split(',');
            var params=new URLSearchParams();
            params.append('usertags',this.checkedtag);
            this.$http.post(config.hostdev+'/v1/statistic/visualize',params).then(response=>{
                var responsemsg=JSON.parse(response.data)['value'].split('&');
                var echartx=responsemsg[0].split('+');
                var echartmeanvmaf=responsemsg[1].split('+');
                var echartminvmaf=responsemsg[2].split('+');
                var echartmaxvmaf=responsemsg[3].split('+');
                var echartmeanssim=responsemsg[4].split('+');
                var echartminssim=responsemsg[5].split('+');
                var echartmaxssim=responsemsg[6].split('+');
                var tablepeak=responsemsg[7].split('+');
                var tableminpeak=responsemsg[8].split('+');
                var tablemaxpeak=responsemsg[9].split('+');
                var tableave=responsemsg[10].split('+');
                var tableminave=responsemsg[11].split('+');
                var tablemaxave=responsemsg[12].split('+');
                var pienum=responsemsg[13].split('+');
                var vmafechart=this.$echarts.init(document.getElementById('vmafechart'));
                var vmafoption={
                    // title:{
                    //     text:'vmaf score',
                    //     x:'center'
                    // },
                    tooltip:{
                        trigger:'axis',
                        axisPointer:{
                            type:'shadow'
                        }
                    },
                    legend:{
                        data:['maxvmaf','meanvmaf'],
                        // x:'left'
                    },
                    toolbox:{
                        show:false,
                    },
                    calculate:true,
                    xAxis:[
                        {
                            type:'category',
                            data:echartx
                        }
                    ],
                    yAxis:[
                        {
                            type:'value'
                        }
                    ],
                    series:[
                        {
                            name:'minvmaf',
                            type:'bar',
                            itemStyle:{
                                normal:{
                                    color:'rgba(0,0,0,0)',
                                }
                            },
                            stack:'vmaf',
                            data:echartminvmaf
                        },
                        {
                            name:'maxvmaf',
                            type:'bar',
                            stack:'vmaf',
                            data:echartmaxvmaf
                        },
                        {
                            name:'meanvmaf',
                            type:'line',
                            // markPoint:{
                            //     data:[
                            //         {type:'max',name:'max'},
                            //         {type:'min',name:'min'}
                            //     ]
                            // },
                            // stack:'vmaf',
                            data:echartmeanvmaf
                        }
                    ]
                };
                vmafechart.setOption(vmafoption);
                var ssimechart=this.$echarts.init(document.getElementById('ssimechart'));
                var ssimoption={
                    // title:{
                    //     text:'ssim score',
                    //     x:'center'
                    // },
                    tooltip:{
                        trigger:'axis',
                        axisPointer:{
                            type:'shadow'
                        }
                    },
                    legend:{
                        data:['maxssim','meanssim'],
                        // x:'left'
                    },
                    toolbox:{
                        show:false,
                    },
                    calculate:true,
                    xAxis:[
                        {
                            type:'category',
                            data:echartx
                        }
                    ],
                    yAxis:[
                        {
                            type:'value'
                        }
                    ],
                    series:[
                        {
                            name:'minssim',
                            type:'bar',
                            itemStyle:{
                                normal:{
                                    color:'rgba(0,0,0,0)',
                                }
                            },
                            stack:'ssim',
                            data:echartminssim
                        },
                        {
                            name:'maxssim',
                            type:'bar',
                            stack:'ssim',
                            data:echartmaxssim
                        },
                        {
                            name:'meanssim',
                            type:'line',
                            // markPoint:{
                            //     data:[
                            //         {type:'max',name:'max'},
                            //         {type:'min',name:'min'}
                            //     ]
                            // },
                            // stack:'vmaf',
                            data:echartmeanssim
                        }
                    ]
                };
                ssimechart.setOption(ssimoption); 
                this.peakdata=[];
                for(var i=0;i<echartx.length;i++){
                    this.peakdata.push({tagname:echartx[i],mean:tablepeak[i],min:tableminpeak[i],max:tablemaxpeak[i]});
                }
                this.avedata=[];
                for(var i=0;i<echartx.length;i++){
                    this.avedata.push({tagname:echartx[i],mean:tableave[i],min:tableminave[i],max:tablemaxave[i]});
                }                
                var numberechart=this.$echarts.init(document.getElementById('numberechart'));
                var piedata=[];
                for(var i=0; i<echartx.length;i++){
                    piedata.push({value:pienum[i],name:echartx[i]});
                }
                var pieoption={
                    // title:{
                    //     text:'video number',
                    //     x:'center'
                    // },
                    tooltip:{
                        trigger:'item',
                    },
                    legend:{
                        data:echartx,
                        // x:'left'
                    },
                    toolbox:{
                        show:false,
                    },
                    calculable:true,
                    series:[
                        {
                            name:'video number',
                            type:'pie',
                            radius:'55%',
                            center:['50%','60%'],
                            data:piedata
                        }
                    ]
                };
                numberechart.setOption(pieoption); 
                this.drawvis=true;
                this.datatab='visualize';               
            },response=>{
                this.$message('fail to visualize data');
            });
        },

        refreshstatistic:function(){
            var aspects=['show','genre','channel','video type']
            this.$http.get(config.hostdev+'/v1/statistic/count').then(response=>{
                var responsedata=JSON.parse(response.data)['value'].split('&');
                responsedata[0]=responsedata[0].split('+');
                responsedata[1]=responsedata[1].split('+');
                this.statisticdata=[];
                for(var i=0;i<responsedata[0].length;i++){
                    this.statisticdata.push({aspect:aspects[i],names:responsedata[0][i],count:responsedata[1][i]});
                }
            },response=>{
                this.$message('fail to refresh tag statistic');
            })            
        },

        gettagstatistic:function(){
            // var aspects=['show','genre','channel','video type']
            this.$http.get(config.hostdev+'/v1/statistic/count').then(response=>{
                var responsedata=JSON.parse(response.data)['value'];
                // responsedata[0]=responsedata[0].split('+');
                // responsedata[1]=responsedata[1].split('+');
                this.statisticdata=[];
                if(typeof(responsedata)!= "undefined"){
                    for(var i=0;i<responsedata.length;i++){
                        this.statisticdata.push({aspect:responsedata[i]['aspect'],names:responsedata[i]['names'],count:responsedata[i]['count']});
                        if(responsedata[i]['aspect']=='show'){
                            this.shows=responsedata[i]['names'].split(',');
                        }
                        if(responsedata[i]['aspect']=='genre'){
                            this.genres=responsedata[i]['names'].split(',');
                        }
                        if(responsedata[i]['aspect']=='channel'){
                            this.channels=responsedata[i]['names'].split(',');
                        }
                        if(responsedata[i]['aspect']=='type'){
                            this.types=responsedata[i]['names'].split(',');
                        }
                    }
                }
                // this.shows=responsedata[0][0].split(',');
            },response=>{
                this.$message('fail to load tag statistic');
            })
        },

        deletetag:function(tagid){
            this.$confirm('Are you sure to delete this tag?','info',{
                confirmButtonText:'Yes',
                cancelButtonText:'Cancel',
                type:'warning'                
            }).then(()=>{
                var params=new URLSearchParams();
                params.append('id',tagid);
                this.$http.delete(config.hostdev+'/v1/statistic/usertag',{data:params}).then(response=>{
                    console.log(response.data);
                    this.loadtags();
                },response=>{
                    this.$message('fail to delete');
                });
            }).catch(()=>{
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

        savetag:function(){
            this.$prompt('Please input tag name','Info',{
                confirmButtonText:'Ok',
                cancelButtonText:'Cancel',
            }).then(({value})=>{
                var params=new URLSearchParams();
                console.log(value);
                params.append('name',value);
                params.append('show',this.showtype);   
                params.append('genre',this.genretype);
                params.append('channel',this.channeltype);
                params.append('video_type',this.videotype);
                params.append('vheight',this.videoheight);
                params.append('vmaf',this.meanvmaf);
                params.append('minvmaf',this.minvmaf);
                params.append('maxvmaf',this.maxvmaf);
                params.append('minssim',this.minssim);
                params.append('maxssim',this.maxssim);
                params.append('ssim',this.meanssim);
                params.append('peak_bitrate',this.meanpeak);
                params.append('minpeak',this.minpeak);
                params.append('maxpeak',this.maxpeak);
                params.append('average_bitrate',this.meanave);
                params.append('minave',this.minave);
                params.append('maxave',this.maxave);
                params.append('video_number',this.videonum);
                this.$http.post(config.hostdev+'/v1/statistic/usertag',params).then(response=>{
                    console.log(response.data);
                    this.loadtags();
                    this.VideoInfoVisible=false;
                },response=>{
                    this.$message('fail to save');
                });
            });

        },

        loadtags:function(){
            this.$http.get(config.hostdev+'/v1/statistic/usertag').then(response=>{
                var tagdata=JSON.parse(response.data)['value']
                console.log(tagdata);
                this.usertagdata=[];
                if(tagdata!=""){
                    // for(var i=0;i<tagdata.length;i++){
                    //     tagdata[i]=tagdata[i].split('+');
                    // }
                    if(typeof(tagdata)!= "undefined"){
                        for(var i=0;i<tagdata.length ;i++){
                            this.usertagdata.push({id:tagdata[i]['id'],name:tagdata[i]['name'],show:tagdata[i]['show'],genre:tagdata[i]['genre'],channel:tagdata[i]['channel'],type:tagdata[i]['video_type'],height:tagdata[i]['height']});
                        }
                    } 
                }
            },response=>{
                this.$message('fail to load tags');
            })
        }
,
        searchvideodata:function(){
            this.showtype='';
            for(var i=0;i<this.selectedshow.length;i++){
                if(i==0){
                    this.showtype=this.showtype+this.selectedshow[0];
                }
                else{
                    this.showtype=this.showtype+','+this.selectedshow[i];
                }
            }
            this.genretype='';
            for(var i=0;i<this.selectedgenre.length;i++){
                if(i==0){
                    this.genretype=this.genretype+this.selectedgenre[0];
                }
                else{
                    this.genretype=this.genretype+','+this.selectedgenre[i];
                }
            }
            this.channeltype='';
            for(var i=0;i<this.selectedchannel.length;i++){
                if(i==0){
                    this.channeltype=this.channeltype+this.selectedchannel[0];
                }
                else{
                    this.channeltype=this.channeltype+','+this.selectedchannel[i];
                }
            }
            this.videotype='';
            for(var i=0;i<this.selectedtype.length;i++){
                if(i==0){
                    this.videotype=this.videotype+this.selectedtype[0];
                }
                else{
                    this.videotype=this.videotype+','+this.selectedtype[i];
                }
            }
            this.videoheight='';
            for(var i=0;i<this.selectedheight.length;i++){
                if(i==0){
                    this.videoheight=this.videoheight+this.selectedheight[0];
                }
                else{
                    this.videoheight=this.videoheight+','+this.selectedheight[i];
                }
            }
            if(this.showtype=='' || this.genretype=='' || this.channeltype=='' || this.videotype=='' || this.videoheight==''){
                this.$alert('Please complete search requirements.','Warning',{
                    confirmButtonText:'Ok',
                });
            }
            else{
                var params=new URLSearchParams();
                params.append('show',this.showtype);   
                params.append('genre',this.genretype);
                params.append('channel',this.channeltype);
                params.append('video_type',this.videotype);
                params.append('height',this.videoheight);
                this.$http.post(config.hostdev+'/v1/statistic/videodata',params).then(response=>{
                    var videoscores=JSON.parse(response.data)['value'].split('&')
                    console.log(videoscores);
                    this.meanvmaf=videoscores[0];
                    this.minvmaf=videoscores[1];
                    this.maxvmaf=videoscores[2];
                    this.meanssim=videoscores[3];
                    this.minssim=videoscores[4];
                    this.maxssim=videoscores[5];
                    this.meanpeak=videoscores[6];
                    this.minpeak=videoscores[7];
                    this.maxpeak=videoscores[8];
                    this.meanave=videoscores[9];
                    this.minave=videoscores[10];
                    this.maxave=videoscores[11];
                    this.videonum=videoscores[12];
                    this.VideoInfoVisible=true;
                },repsonse=>{
                    this.$message('fail to search');
                });
            }
        },

        changeassetpage:function(assetpage){
            this.assetpage=assetpage;
        },

        changerunningpage:function(runningpage){
            this.runningpage=runningpage;
        },

        changehistorypage:function(historypage){
            this.historypage=historypage;
        },

        calctabclick:function(tabname){
            if(tabname=="completed"){
                this.hisdata=[];
                this.loadhistory();
            }
            if(tabname=='running'){
                this.calcdata=[];
                this.loadrunningtask();
            }
        },

        deleteone:function(videoname){
            this.$confirm('Are you sure to delete this history?','info',{
                confirmButtonText:'Yes',
                cancelButtonText:'Cancel',
                type:'warning'                
            }).then(()=>{
                console.log('yes');
                var params=new URLSearchParams();
                params.append('videoname',videoname);
                params.append('num','one');
                this.$http.delete(config.hostdev+'/v1/calculate/history',{data:params}).then(response=>{
                    this.hisdata=[];
                    this.loadhistory();
                },repsonse=>{
                    this.$message('fail to delete');
                });
            }).catch(()=>{
                // this.$message('cancel deletion');
            });
        },

        deletehistory:function(){
            this.$confirm('Are you sure to delete all the history?','info',{
                confirmButtonText:'Yes',
                cancelButtonText:'Cancel',
                type:'warning'
            }).then(()=>{
                var params=new URLSearchParams();
                params.append('num','all');
                this.$http.delete(config.hostdev+'/v1/calculate/history',{data:params}).then(response=>{
                    this.hisdata=[];
                    this.loadhistory();
                },response=>{
                    this.$message('fail to delete history');
                })
            }).catch(()=>{
                // this.$message('cancel deletion');
            });
        },

        loadrunningtask:function(){
            this.$http.get(config.hostdev+'/v1/calculate/running').then(response=>{
                var runningtasks=JSON.parse(response.data)['value'];
                // for(var i=0;i<runningtasks.length;i++){
                //     runningtasks[i]=runningtasks[i].split('+');
                // }
                this.calcdata=[];
                for (var i=0;i<runningtasks.length;i++){
                    this.calcdata.push({srcvideo:runningtasks[i]['sourcevideo'],tranvideo:runningtasks[i]['transcodedvideo'],createdat:runningtasks[i]['createdat']})
                }
                // for(var i=0;i<this.calcdata.length;i++){
                //     if(runningtasks.indexOf(this.calcdata[i])==-1){
                //         this.calcdata.splice(i,1);
                //     }
                // }
            },response=>{
                this.$message('fail to load running tasks');
            })
        },

        loadhistory:function(){
            this.$http.get(config.hostdev+'/v1/calculate/history').then(response=>{
                var msgarray=JSON.parse(response.data)['value']
                // for(var i=0; i<msgarray.length ;i++){
                //     msgarray[i]=msgarray[i].split('+')
                // }
                if(typeof(msgarray)!= "undefined"){
                    for(var i=0;i<msgarray.length ;i++){
                        this.hisdata.push({srcvideo:msgarray[i]['sourcevideo'],tranvideo:msgarray[i]['transcodedvideo'],createdat:msgarray[i]['createdat']});
                    }
                }
            },response=>{
                this.$message('fail to load calculate history');
            });
        },

        showlog:function(videoname){
            // var logname=videoname.split('.')[0]+'.vmaflog';
            var params=new URLSearchParams();
            params.append('logname',videoname);
            this.$http.post(config.hostdev+'/v1/calculate/logfile',params).then(response=>{
                this.$refs.logfile.value=response.data;
            },response=>{
                this.$message('fail to load log file');
            });
            this.LogFileVisible=true;
            console.log(videoname);
        },

        calculatevmaf:function(){
            var calflag=1;
            if(calflag==1){
                var ffmpeginfo=this.sourcevideo+'&'+this.transcodedvideo+'&'+this.reftype+'&'+this.distype+'&'+this.model+'&'+this.refse+'&'+this.disse+'&'+this.subsample;
                var params = new URLSearchParams();
                params.append('ffmpeginfo', ffmpeginfo);
                this.$http.post(config.hostdev + '/v1/calculate/running', params).then(response => {
                    this.caltab="running";
                    // this.calcdata.pop();
                    // if(response.data=='calculate failed'){
                    //     this.$message('fail to calculate');
                    //     // this.calcdata.pop();
                    // }
                    if(JSON.parse(response.data)['message']=="task already exists"){
                        this.$message('task already exists');
                        // this.calcdata.pop();
                    }
                }, response => {
                    this.$message('calculate failed');
                });
                var myDate = new Date();
                var nowtime=myDate.toLocaleDateString()+'-'+myDate.getHours()+':'+myDate.getMinutes()+':'+myDate.getSeconds();
                this.calcdata.push({srcvideo:this.sourcevideo,tranvideo:this.transcodedvideo,createdat:nowtime});
                console.log(ffmpeginfo);
            }
        },

        choosesourcevideo:function(){
            if(this.divSourceVisible==false){
                this.sourcevideo='/large';
                this.divSourceVisible=true;
                this.sourcechoosestate="Confirm";
            }
            else{
                this.divSourceVisible=false;
                this.sourcechoosestate="Choose";
                this.sourcevideo=sourceiframe.window.clickconfirm();
            }
        },

        choosetranscodedvideo:function(){
            if(this.divTranscodedVisible==false){
                this.divTranscodedVisible=true;
                this.transcodedvideo='/large';
                this.transcodedchoosestate="Confirm";
            }
            else{
                this.divTranscodedVisible=false;
                this.transcodedchoosestate="Choose";
                this.transcodedvideo=transcodediframe.window.clickconfirm();
            }
        },

        frameimgerror: function () {
            this.$message('can not load frame image');
        },

        loadvideoerror: function () {
            this.$message('can not load video');
        },

        addasset: function () {
            this.assetfilefolder = "";
            this.tablesearchresult = [];
            this.addassetfiledialog = true;
            this.changetype = 'new';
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

            this.assetedfiles = assetinfo.stringfilenames.split(',');
            var params = new URLSearchParams();
            params.append('assetname', assetinfo.radio);
            this.$http.post(config.hostdev + '/v1/compare/assetfile2path', params).then(response => {
                this.assetfolders = JSON.parse(response.data)['value'].split("'")[0].split(",");
                for (var i = 0; i < this.assetedfiles.length; i++) {
                    this.tableassetedfiles.push({
                        files: this.assetedfiles[i],
                        filepath: this.assetfolders[i]
                    });
                }
                this.loadassetfile = false;
            }, response => {
                this.loadassetfile = false;
                this.$message('get asset file path failed');
            });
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
                this.checkedassetname = radiofiles.split(',');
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
            params.append('assetname', assetname);
            this.$http.delete(config.hostdev + '/v1/compare/assetfiles', {data:params}).then(response => {
                // loadfiles=response.data;
                if (JSON.parse(response.data)["status"] == 'fail') {
                    this.$message('fail to delete asset');
                } else if (JSON.parse(response.data)["status"] == "success") {
                    this.$message({
                        showClose: true,
                        message: 'delete success',
                        type: 'success'
                    });
                }
                this.tabledata = [];
                this.getassetfiles();
            }, response => {
                this.$message('delete failed');
            });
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
                    filepath: this.assetfolders[i]
                });
            }
        },

        choosefileclick: function () {
            this.checkednames = [];
            this.checkedremotenames = [];
            this.assetradio = "";
        },

        changeradio: function (chosenassetfiles) {
            this.checkedassetname = chosenassetfiles.split(',');
        },

        changeassetname: function () {
            if (this.assetname == "") {
                this.$message({
                    showClose: true,
                    message: 'please input asset name!',
                    type: 'warning'
                });
                return;
            }
            for (var i = this.assetfolders.length; i < this.tableassetedfiles.length; i++) {
                this.assetfolders.push(this.lastassetfolder);
            }
            this.inputassetname = false;
            this.loadassetfile=false;
            var params = new URLSearchParams();
            var allassetfiles = [];
            for (var i = 0; i < this.tableassetedfiles.length; i++) {
                allassetfiles.push(this.tableassetedfiles[i].files);
            }
            params.append('changetype', this.changetype);
            params.append('assetedfiles', allassetfiles);
            params.append('assetname', this.assetname);
            params.append('assetfilefolder', this.assetfolders);
            this.$http.post(config.hostdev + '/v1/compare/assetfiles', params).then(response => {
                // loadfiles=response.data;
                if (JSON.parse(response.data)["status"] == "success") {
                    this.$message({
                        showClose: true,
                        message: 'save success',
                        type: 'success'
                    });
                } else {
                    this.$message(JSON.parse(response.data)["message"]);
                }
                this.tabledata = [];
                this.getassetfiles();
            }, response => {
                this.$message('save failed');
                this.tabledata = [];
                this.getassetfiles();
            });
            this.addassetfiledialog = false;
        },

        changeassetfilefolder: function () {
            if(this.divassetVisible==false){
                this.divassetVisible=true;
                this.assetresult=false;
                this.assetdirstate='Search Remote Dir';
            }
            else{
                this.assetfilefolder=assetiframe.clickconfirm();
                this.assetdirstate='Choose Remote Dir';
                this.divassetVisible=false;
                this.assetresult=true;
                this.searchremotedir = true;
                this.loadsearchresult = true;
                for (var i = this.assetfolders.length; i < this.tableassetedfiles.length; i++) {
                    this.assetfolders.push(this.lastassetfolder);
                }
                this.lastassetfolder = this.assetfilefolder;
                var params = new URLSearchParams();
                params.append('assetfilefolder', this.assetfilefolder);
                this.$http.post(config.hostdev + '/v1/compare/assetpath2file', params).then(response => {
                    // loadfiles=response.data;
                    this.tablesearchresult = [];
                    if (JSON.parse(response.data)['status'] == "fail") {
                        this.$message("path does not exist");
                        this.loadsearchresult = false;
                        return;
                    }
                    this.filetobeasseted = JSON.parse(response.data)['value'].split(',');
                    this.filetobeasseted.pop();
                    this.filetobeasseted.sort();
                    for (var i = 0; i < this.filetobeasseted.length; i++) {
                        this.tablesearchresult.push({
                            files: this.filetobeasseted[i]
                        });
                    }
                    this.loadsearchresult = false;
                    this.searchremotedir = false;
                }, response => {
                    this.$message('load failed');
                    this.tablesearchresult = [];
                    this.loadsearchresult = false;
                    this.searchremotedir = false;
                })
            }
        },

        getfileroot: function () {
            this.$http.get(config.hostdev + '/v1/compare/fileroot').then(response => {
                this.fileroot = JSON.parse(response.data)['value'];
            }, response => {
                this.$message('get file root error');
            });
        },

        changefileroot: function () {
            if(this.divfileVisible==false){
                this.divfileVisible=true;
                this.filerootstate='Update';
            }
            else{
                // console.log(choosefileiframe.clickconfirm());
                this.fileroot=choosefileiframe.clickconfirm();
                this.filerootstate='Choose';
                this.divfileVisible=false;
                this.updatescorefiles = true;
                var params = new URLSearchParams();
                params.append('fileroot', this.fileroot);
                this.$http.put(config.hostdev + '/v1/compare/fileroot', params).then(response => {
                    if (JSON.parse(response.data)['status'] == "fail") {
                        if(JSON.parse(response.data)['message'] == "path does not exist"){
                            this.$message("path does not exist");
                            this.updatescorefiles = false;
                        }
                        if(JSON.parse(response.data)['message'] == "change file root error"){
                            this.$message("fail to change file root");
                            this.updatescorefiles = false;
                        }
                    } else if (JSON.parse(response.data)['status'] == "success") {
                        this.$message({
                            showClose: true,
                            message: 'load succeed',
                            type: 'success'
                        });
                        this.checkedremotenames = [];
                        this.updatescorefiles = false;
                    } else {
                        this.$message('load failed');
                        this.updatescorefiles = false;
                    }
                    this.scorefiles();
                }, response => {
                    this.updatescorefiles = false;
                    this.$message('post failed');
                })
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
                            files2: this.scorefilenames[i + 1]
                        });
                    } else {
                        this.tablescorefiles.push({
                            files1: this.scorefilenames[i],
                            files2: ''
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
            console.log('get frame image');
            this.imgblobs=[];
            this.imgsrcs = [];
            this.imgnames=[];
            var i = 0;
            var _this = this;

            function req_image_remote(index,file_name) {
                var cur_index = index;
                var img_url = config.hostdev + "/v1/compare/image/" + file_name + '&' + frameindex;
                if (img_url in _this.imgloading) return;
                _this.imgloading[img_url] = true;
                _this.$http.get(img_url, {responseType:'arraybuffer'}).then(response => {
                    delete _this.imgloading[img_url];
                    var arrayBufferView=new Uint8Array(response.data);
                    _this.imgblobs[cur_index]=new Blob([arrayBufferView], {"type": "image/jpeg"});
                    _this.imgsrcs.push(window.URL.createObjectURL(_this.imgblobs[cur_index]));
                    _this.imgnames.push(file_name);
                }, response => {
                    delete this.imgloading[img_url];
                    _this.$message('get image error');
                });
                // _this.imgsrcs[cur_index] = window.URL.createObjectURL(_this.imgblobs[cur_index]);
            }

            function req_image_asset(index,file_name) {
                var cur_index = index;
                var img_url = config.hostdev + "/v1/compare/image/" + _this.assetradio + '&' + file_name + '&' + frameindex;
                if (img_url in _this.imgloading) return;
                _this.imgloading[img_url] = true;
                _this.$http.get(img_url, {responseType:'arraybuffer'}).then(response => {
                    delete _this.imgloading[img_url];
                    var arrayBufferView=new Uint8Array(response.data);
                    _this.imgblobs[cur_index]=new Blob([arrayBufferView],{"type": "image/jpeg"});
                    _this.imgsrcs.push(window.URL.createObjectURL(_this.imgblobs[cur_index]));
                    _this.imgnames.push(file_name);
                }, response => {
                    delete _this.imgloading[img_url];
                    _this.$message('get image error');
                });
            }

            // while(i < this.checkednames.length){
                for (var i = 0; i < this.checkednames.length; i++) {
                    // var cur_index = i;
                    var file_name = this.checkednames[i].substring(0, this.checkednames[i].lastIndexOf('.'));
                    if (this.choosefiletab == 'byremotedir') {
                        var img_name=file_name;
                        req_image_remote(i,img_name);
                        // this.imgsrcs[i] = config.hostdev + "/image/" + file_name + '&' + frameindex;
                    }
                    if (this.choosefiletab == 'byassetid') {
                        var img_name=file_name;
                        req_image_asset(i,img_name);
                        //etTimeout(function(){},6000);
                    // this.imgsrcs[i] = config.hostdev + "/image/" + this.assetradio + '&' + file_name + '&' + frameindex;
                    }
                }
        },

        clickselected: function (event) {
            console.log('Click selected');
            if (typeof (window.clickedSelectedIndex) != "undefined") {
                var clickedIndex = window.clickedSelectedIndex; //this.partchart[0].getElementsAtEvent(event)[0]["_index"];
                var extractnum = this.len / 120;
                extractnum = Math.floor(extractnum);
                var frameindex = this.clickedoverall - Math.floor(extractnum / 2) + clickedIndex;
                this.$refs.videoa.currentTime = frameindex*this.nsubsample/this.fps;
                this.getimage(frameindex*this.nsubsample/this.fps);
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
            if (typeof (window.clickedIndex) != "undefined" ) {
                console.log('click canvas');
                var clickedIndex = window.clickedIndex; //this.charts[canvasflag].getElementsAtEvent(event)[0]["_index"];
                if(event=="previous"){
                    clickedIndex=clickedIndex-1;
                    window.clickedIndex=window.clickedIndex-1;
                }
                if(event=="next"){
                    clickedIndex=clickedIndex+1;
                    window.clickedIndex=window.clickedIndex+1;
                }
                var frameindex = 0;
                var extractnum = this.len / 120;
                extractnum = Math.floor(extractnum);
                this.getimageflag=0;
                if (this.len < 120) {
                    frameindex = clickedIndex;
                } else {
                    frameindex = Math.floor(extractnum / 2) + clickedIndex * extractnum;
                }                                                                                                                               
                
                if(event=="previouspoint"){
                    frameindex=this.clickedoverall-1;
                }
                if(event=="nextpoint"){
                    frameindex=this.clickedoverall+1;
                }

                this.clickedoverall = frameindex;

		if(this.len>119){
                    this.getimage(frameindex*this.nsubsample/this.fps);
                    this.$refs.videoa.currentTime = frameindex*this.nsubsample/this.fps;
		}
		else{
		    if(event=="previouspoint" || event=="nextpoint"){
			this.getimage(frameindex*1/this.fps);
			this.$refs.videoa.currentTime = frameindex*1/this.fps;
		    }
		    else{
			this.getimage(frameindex*this.nsubsample/this.fps);
                        this.$refs.videoa.currentTime = frameindex*this.nsubsample/this.fps;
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
                            datasets: []
                        }
                        var start = 0;
                        var end = extractnum+3;
                        if (frameindex > Math.floor(extractnum / 2)) {
                            start = frameindex - Math.floor(extractnum / 2)-3;
                            end = frameindex + Math.floor(extractnum / 2)+3;
                        }
                        if (frameindex + Math.floor(extractnum / 2) > this.len) {
                            start = frameindex - Math.floor(extractnum / 2)-3;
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
                                data: []
                            };
                            for (var j = start; j < end; j++) {
                                objvmaf.data.push(this.vmaf[i * this.len + j]);
                                if (i == 0) datapartvmaf.labels.push(j);
                            }
                            datapartvmaf.datasets.push(objvmaf);
                        }
                        var myLineChartvmaf = new Chart(ctxpartvmaf, {
                            type: 'line',
                            data: datapartvmaf,
                            options: {
                                events: ['click'],
                                animation: {
                                    duration: 0, // general animation time
                                },
                                // hover: {
                                //     animationDuration: 0, // duration of animations when hovering an item
                                // },
                                responsiveAnimationDuration: 0, // animation duration after a resize
                                title: {
                                    display: true,
                                    text: 'Selected',
                                    position: 'top',
                                    fontSize: 16
                                },
                                onClick: function (e) {
                                    var element = this.getElementAtEvent(e);
                                    if (element.length != 0) window.clickedSelectedIndex = element[0]["_index"];
                                },
                                tooltips: {
                                    mode: 'index',
                                },
                                legend: {
                                    position: 'top',
                                    labels: {
                                        usePointStyle: true
                                    }
                                },
                                scales: {
                                    yAxes: [{
                                        ticks: {
                                            min: 0,
                                            max: 100
                                        }
                                    }]
                                },
                            }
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
                            datasets: []
                        }
                        var start = 0;
                        var end = extractnum+3;
                        if (frameindex > Math.floor(extractnum / 2)) {
                            start = frameindex - Math.floor(extractnum / 2)-3;
                            end = frameindex + Math.floor(extractnum / 2)+3;
                        }
                        if (frameindex + Math.floor(extractnum / 2) > this.len) {
                            start = frameindex - Math.floor(extractnum / 2)-3;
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
                                data: []
                            };
                            for (var j = start; j < end; j++) {
                                objpsnr.data.push(this.psnr[i * this.len + j]);
                                if (i == 0) datapartpsnr.labels.push(j);
                            }
                            datapartpsnr.datasets.push(objpsnr);
                        }
                        var myLineChartpsnr = new Chart(ctxpartpsnr, {
                            type: 'line',
                            data: datapartpsnr,
                            options: {
                                events: ['click'],
                                animation: {
                                    duration: 0, // general animation time
                                },
                                // hover: {
                                //     animationDuration: 0, // duration of animations when hovering an item
                                // },
                                responsiveAnimationDuration: 0, // animation duration after a resize
                                title: {
                                    display: true,
                                    text: 'Selected',
                                    position: 'top',
                                    fontSize: 16
                                },
                                onClick: function (e) {
                                    var element = this.getElementAtEvent(e);
                                    if (element.length != 0) window.clickedSelectedIndex = element[0]["_index"];
                                },
                                tooltips: {
                                    mode: 'index',
                                },
                                legend: {
                                    position: 'top',
                                    labels: {
                                        usePointStyle: true
                                    }
                                },
                            }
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
                            datasets: []
                        }
                        var start = 0;
                        var end = extractnum+3;
                        if (frameindex > Math.floor(extractnum / 2)) {
                            start = frameindex - Math.floor(extractnum / 2)-3;
                            end = frameindex + Math.floor(extractnum / 2)+3;
                        }
                        if (frameindex + Math.floor(extractnum / 2) > this.len) {
                            start = frameindex - Math.floor(extractnum / 2)-3;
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
                                data: []
                            };
                            for (var j = start; j < end; j++) {
                                objssim.data.push(this.ssim[i * this.len + j]);
                                if (i == 0) datapartssim.labels.push(j);
                            }
                            datapartssim.datasets.push(objssim);
                        }
                        var myLineChartssim = new Chart(ctxpartssim, {
                            type: 'line',
                            data: datapartssim,
                            options: {
                                events: ['click'],
                                animation: {
                                    duration: 0, // general animation time
                                },
                                // hover: {
                                //     animationDuration: 0, // duration of animations when hovering an item
                                // },
                                responsiveAnimationDuration: 0, // animation duration after a resize
                                title: {
                                    display: true,
                                    text: 'Selected',
                                    position: 'top',
                                    fontSize: 16
                                },
                                onClick: function (e) {
                                    var element = this.getElementAtEvent(e);
                                    if (element.length != 0) window.clickedSelectedIndex = element[0]["_index"];
                                },
                                tooltips: {
                                    mode: 'index',
                                },
                                legend: {
                                    position: 'top',
                                    labels: {
                                        usePointStyle: true
                                    }
                                },
                            }
                        });
                        this.partchartssim.push(myLineChartssim);
                    }
                }
            }
        },

        getvideo: function () {
            for (var i = 0; i < this.checkednames.length && i < 2; i++) {
                if (i == 0) {
                    this.videoname = this.checkednames[0].substring(0, this.checkednames[0].lastIndexOf('.json'));
                    if (this.choosefiletab == 'byremotedir') {
                        this.video1 = config.hostdev + "/v1/compare/video/" + this.videoname + '.mp4';
                    }
                    if (this.choosefiletab == 'byassetid') {
                        this.video1 = config.hostdev + "/v1/compare/video/" + this.assetradio + '&' + this.videoname + '.mp4';
                    }
                }
                if (i == 1) {
                    this.videoname = this.checkednames[1].substring(0, this.checkednames[1].lastIndexOf('.json'));
                    if (this.choosefiletab == 'byremotedir') {
                        this.video2 = config.hostdev + "/v1/compare/video/" + this.videoname + '.mp4';
                    }
                    if (this.choosefiletab == 'byassetid') {
                        this.video2 = config.hostdev + "/v1/compare/video/" + this.assetradio + '&' + this.videoname + '.mp4';
                    }
                }
            }
            this.player1=videojs("videoa");
            this.player1.src(this.video1);
            this.player2=videojs("videob");
            this.player2.src(this.video2);

            var _this1=this;

            this.player1.on('seeking',function(){
                _this1.player2.currentTime(_this1.player1.currentTime());
                if(_this1.getimageflag==1){
                    _this1.imgsrcs=[];
                    _this1.getimage(_this1.player1.currentTime());
                }
                _this1.getimageflag=1;
            });
            this.player1.on('pause',function(){
                _this1.player2.pause();
            });
            this.player1.on('play',function(){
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
                datasets: [] // y labels
            };
            var datap = {
                labels: [],
                datasets: []
            };
            var datas = {
                labels: [],
                datasets: []
            };
            var datams = {
                labels: [],
                datasets: []
            };

            var chartvmaf = this.$refs.vmafline;
            var chartpsnr = this.$refs.psnrline;
            var chartssim = this.$refs.ssimline;
            var chartmsssim = this.$refs.msssimline;
            var legend = this.$refs.legend;

            var ctxv = chartvmaf.getContext('2d');
            var ctxp = chartpsnr.getContext('2d');
            var ctxs = chartssim.getContext('2d');
            var ctxms = chartmsssim.getContext('2d');

            for (var i = 0; i < this.videoNum; i++) {
                // create line color randomly
                var lineColor = 'rgb(' + parseInt(255 * Math.random()) + ',' + parseInt(255 * Math.random()) + ',' + parseInt(255 * Math.random()) + ')';
                this.linecolors.push(lineColor);
                var objv = {
                    label: this.checkednames[i],
                    backgroundColor: "transparent",
                    borderColor: lineColor,
                    pointColor: lineColor,
                    pointStrokeColor: "#fff",
                    data: []
                };

                var objp = {
                    label: this.checkednames[i],
                    backgroundColor: "transparent",
                    borderColor: lineColor,
                    pointColor: lineColor,
                    pointStrokeColor: "#fff",
                    data: []
                };

                var objs = {
                    label: this.checkednames[i],
                    backgroundColor: "transparent",
                    borderColor: lineColor,
                    pointColor: lineColor,
                    pointStrokeColor: "#fff",
                    data: []
                };

                var objms = {
                    label: this.checkednames[i],
                    backgroundColor: "transparent",
                    borderColor: lineColor,
                    pointColor: lineColor,
                    pointStrokeColor: "#fff",
                    data: []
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
                            for (var k = j * extractnum; k < j * extractnum + extractnum; k++) {
                                harmonicsum = harmonicsum + 1 / (this.vmaf[i * this.len + k] + 1);
                            }
                            var harmonicmean = extractnum / harmonicsum - 1;
                            var val_min = 100;
                            for (var k = j * extractnum; k < j * extractnum + extractnum; k++) {
                                val_min = Math.min(val_min, (this.vmaf[i * this.len + k] + 1));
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
                                harmonicsum = harmonicsum + 1 / (this.vmaf[i * this.len + k] + 1);
                            }
                            var harmonicmean = (this.len - 120 * extractnum) / harmonicsum - 1;
                            objv.data.push(harmonicmean);
                            if (i == 0) {
                                datav.labels.push(120 * extractnum + Math.floor((this.len - 120 * extractnum) / 2));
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
                                for (var k = j * extractnum; k < j * extractnum + extractnum; k++) {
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
                                var harmonicmean = (this.len - 120 * extractnum) / harmonicsum - 1;
                                objp.data.push(harmonicmean);
                                if (i == 0) datap.labels.push(120 * extractnum + Math.floor((this.len - 120 * extractnum) / 2));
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
                                for (var k = j * extractnum; k < j * extractnum + extractnum; k++) {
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
                                var harmonicmean = (this.len - 120 * extractnum) / harmonicsum - 1;
                                objs.data.push(harmonicmean);
                                if (i == 0) datas.labels.push(120 * extractnum + Math.floor((this.len - 120 * extractnum) / 2));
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
                                for (var k = j * extractnum; k < j * extractnum + extractnum; k++) {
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
                                var harmonicmean = (this.len - 120 * extractnum) / harmonicsum - 1;
                                objms.data.push(harmonicmean);
                                if (i = 0) datams.labels.push(120 * extractnum + Math.floor((this.len - 120 * extractnum) / 2));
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
                    type: 'line',
                    data: datav,
                    options: {
                        title: {
                            display: true,
                            text: 'Overall',
                            position: 'top',
                            fontSize: 18
                        },
                        onClick: function (e) {
                            var element = this.getElementAtEvent(e);
                            if (element.length != 0) window.clickedIndex = element[0]["_index"];
                        },
                        tooltips: {
                            mode: 'index',
                        },
                        legend: {
                            position: 'top',
                            labels: {
                                usePointStyle: true
                            },
                            onClick: function (e, legendItem) {
                                var index = legendItem.datasetIndex;
                                var ci = this.chart;
                                var meta = ci.getDatasetMeta(index);
                                // See controller.isDatasetVisible comment
                                meta.hidden = meta.hidden === null ? !ci.data.datasets[index].hidden : null;
                                // We hid a dataset ... rerender the chart
                                ci.update();
                            },
                        },
                        scales: {
                            yAxes: [{
                                ticks: {
                                    min: 0,
                                    max: 105
                                }
                            }]
                        },
                    },
                });
                this.charts.push(myLineChart);
            } else {
                chartvmaf.style.width = "300px";
                ctxv.font = "20px Georgia";
                ctxv.fillText("There are no VMAF data", 30, 70)
            }
            //psnr
            if (Math.min.apply(Math, this.psnr) != 101) {
                var myLineChart = new Chart(ctxp, {
                    type: 'line',
                    data: datap,
                    options: {
                        title: {
                            display: true,
                            text: 'psnr',
                            position: 'top',
                            fontSize: 18
                        },
                        onClick: function (e) {
                            var element = this.getElementAtEvent(e);
                            if (element.length != 0) window.clickedIndex = element[0]["_index"];
                        },
                        tooltips: {
                            mode: 'index'
                        },
                        legend: {
                            position: 'top',
                            labels: {
                                usePointStyle: true
                            },
                            onClick: function (e, legendItem) {
                                var index = legendItem.datasetIndex;
                                var ci = this.chart;
                                var meta = ci.getDatasetMeta(index);
                                // See controller.isDatasetVisible comment
                                meta.hidden = meta.hidden === null ? !ci.data.datasets[index].hidden : null;
                                // We hid a dataset ... rerender the chart
                                ci.update();
                            }
                        },
                        scales: {
                            yAxes: [{
                                ticks: {
                                    min: 18,
                                    max: 49
                                }
                            }]
                        }
                    }
                });
                this.charts.push(myLineChart);
            } else {
                chartpsnr.style.width = "300px";
                ctxp.font = "20px Georgia";
                ctxp.fillText("There are no PSNR data", 30, 70)
            }
            //ssim
            if (Math.min.apply(Math, this.ssim) != 101) {
                var myLineChart = new Chart(ctxs, {
                    type: 'line',
                    data: datas,
                    options: {
                        title: {
                            display: true,
                            text: 'ssim',
                            position: 'top',
                            fontSize: 18
                        },
                        onClick: function (e) {
                            var element = this.getElementAtEvent(e);
                            if (element.length != 0) window.clickedIndex = element[0]["_index"];
                        },
                        tooltips: {
                            mode: 'index'
                        },
                        legend: {
                            position: 'top',
                            labels: {
                                usePointStyle: true
                            },
                            onClick: function (e, legendItem) {
                                var index = legendItem.datasetIndex;
                                var ci = this.chart;
                                var meta = ci.getDatasetMeta(index);
                                // See controller.isDatasetVisible comment
                                meta.hidden = meta.hidden === null ? !ci.data.datasets[index].hidden : null;
                                // We hid a dataset ... rerender the chart
                                ci.update();
                            }
                        },
                    }
                });
                this.charts.push(myLineChart);
            } else {
                chartssim.style.width = "300px";
                ctxs.font = "20px Georgia";
                ctxs.fillText("There are no SSIM data", 30, 70)
            }
            //ms_ssim
            if (Math.min.apply(Math, this.ms_ssim) != 101) {
                var myLineChart = new Chart(ctxms, {
                    type: 'line',
                    data: datams,
                    options: {
                        title: {
                            display: true,
                            text: 'ms_ssim',
                            position: 'top',
                            fontSize: 18
                        },
                        onClick: function (e) {
                            var element = this.getElementAtEvent(e);
                            if (element.length != 0) window.clickedIndex = element[0]["_index"];
                        },
                        tooltips: {
                            mode: 'index'
                        },
                        legend: {
                            position: 'top',
                            labels: {
                                usePointStyle: true
                            },
                            onClick: function (e, legendItem) {
                                var index = legendItem.datasetIndex;
                                var ci = this.chart;
                                var meta = ci.getDatasetMeta(index);
                                // See controller.isDatasetVisible comment
                                meta.hidden = meta.hidden === null ? !ci.data.datasets[index].hidden : null;
                                // We hid a dataset ... rerender the chart
                                ci.update();
                            }
                        },
                    }
                });
                this.charts.push(myLineChart);
            } else {
                chartmsssim.style.width = "300px";
                ctxms.font = "20px Georgia";
                ctxms.fillText("There are no MS_SSIM data", 30, 70)
            }
        },

        scorefiles() {
            console.log('score file list.');
            this.tablescorefiles = [];
            this.loadscorefiles = true;
            this.$http.get(config.hostdev + '/v1/compare/scorefiles').then(response => {
                this.jsonscores = JSON.parse(response.data)["value"];
                console.log('get scorefiles');
                if (!this.jsonscores) {
                    this.loadscorefiles=false;
                    return;
                }
                // alert(this.jsonscores.length);
                this.scorefilenames = this.jsonscores;
                this.scorefilenames.sort();
                for (var i = 0; i < this.scorefilenames.length; i = i + 2) {
                    if (i + 1 < this.scorefilenames.length) {
                        this.tablescorefiles.push({
                            files1: this.scorefilenames[i],
                            files2: this.scorefilenames[i + 1]
                        });
                    } else {
                        this.tablescorefiles.push({
                            files1: this.scorefilenames[i],
                            files2: ''
                        });
                    }
                }
                this.loadscorefiles = false;
                setTimeout(() => {
                    this.updatescorefiles = false;
                }, 1000);
            }, response => {
                this.$message('load file error');
                this.loadscorefiles = false;
            });
        },

        getassetfiles: function () {
            console.log('get asset files.');
            this.assetfilelist = [];
            this.assetnamelist = [];
            this.$http.get(config.hostdev + '/v1/compare/assetfiles').then(response => {
                if (response.data['status'] == 'fail') {
                    this.$message('fail to get assets');
                } else {
                    var responselist = JSON.parse(response.data)['value'];
                    console.log(responselist);
                    if(typeof(responselist)!='undefined'){
                        for(var i=0;i<responselist.length;i++){
                            this.assetnamelist.push(responselist[i]['assetname']);
                            var responsefile=responselist[i]['assetfiles'].split(',');
                            var assetfilelabel=[];
                            this.assetfilelist.push([responsefile]);
                            for (var j = 0; j < responsefile.length; j++) {
                                assetfilelabel.push(responsefile[j] + '&' + responselist[i]['assetname'].toString());
                            }

                            this.tabledata.push({
                                id:i+1,
                                filelabel: assetfilelabel,
                                files: this.assetfilelist[i],
                                radio: this.assetnamelist[i],
                                stringfiles: assetfilelabel.toString(),
                                stringfilenames: this.assetfilelist[i].toString()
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
            }, response => {
                this.$message('get asset file error');
            });
        },

        onSubmit() {
            // this.clearcanvas();
            this.video1 = "";
            this.video2 = "";
            console.log('submit!');
            var params = new URLSearchParams();
            if (this.choosefiletab == "byremotedir") {
                if (this.checkedremotenames.length == 0) {
                    this.$message("no file selected");
                    return;
                }
                this.checkednames = this.checkedremotenames;
                params.append('type', 'byremotedir');
                params.append('checkednames', this.checkednames);
            }
            if (this.choosefiletab == "byassetid") {
                if (this.checkedassetname.length == 0) {
                    this.$message("no file selected");
                    return;
                }
                this.checkednames = [];
                for (var i = 0; i < this.checkedassetname.length; i++) {
                    var cur_checked_list = this.checkedassetname[i].split('&');
                    this.checkednames.push(cur_checked_list[0]);
                }
                params.append('type', 'byassetid');
                params.append('name', this.assetradio);
                params.append('checkednames', this.checkednames);
            }
            this.loadcanvas = true;
            this.$http.post(config.hostdev + '/v1/compare/scorefiles', params).then(response => {
                if (JSON.parse(response.data)['status']=='fail') {
                    this.$message(JSON.parse(response.data)['message']);
                }
                else if(JSON.parse(response.data)['message'].toLowerCase().startsWith('error:')){
                    this.$message(JSON.parse(response.data)['message']);
                }
                else{
                    this.scores = JSON.parse(response.data)['value'];
                    this.scores=JSON.parse(this.scores);
                    // this.checked_names = new Array();
                    // for (var i = 0; i < this.checkednames.length; i++) {
                    //   this.checked_names.push(this.scores[i]);
                    // }
                    this.vmaf = this.scores['vmaf'];//[0];
                    this.psnr = this.scores['psnr'];//[1];
                    this.ssim = this.scores['ssim'];//[2];
                    this.ms_ssim = this.scores['ms_ssim'];//[3];
                    this.v_meanlist = this.scores['v_mean'];//[4];
                    this.h_meanlist = this.scores['h_mean'];//[5];
                    this.videoNum = this.v_meanlist.length;
                    this.len = this.vmaf.length / this.videoNum;
                    console.log(this.videoNum, this.len);
                    this.drawline();
                    this.getvideo();
                }
                this.loadcanvas = false;
                this.selectnumber=true;
            }, response => {
                this.$message('submit error');
                this.loadcanvas = false;
            })
	    this.selectedbutton=true;
        },

    }
}
</script>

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
    background: #FFF;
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
    background: #FFF;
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
