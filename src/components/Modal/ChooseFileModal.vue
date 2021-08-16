<template>
	<div>
		<a-modal
			:visible.sync="dialogFormVisible"
			title="Choose File"
			okText="Submit"
			width="70%"
			@cancel="dialogFormVisible = false"
			@ok="dialogFormVisible = false;onSubmit();"
		>
			<a-tabs
				default-active-key="byassetid"
				v-model="choosefiletab"
			>
				<!-- By Asset Name -->
				<a-tab-pane key="byassetid">
					<span slot="tab">
						<a-icon
							type="smile"
							style="vertical-align: baseline;"
						/>
						By Asset Name
					</span>
					<a-table
						:data-source="tabledata"
						rowKey='id'
						:rowSelection="{selectedRowKeys: selectedRowKeys, onChange:onSelectChange,type:'radio'}"
					>
						<a-table-column
							dataIndex="radio"
							title="Asset Name"
						>
						</a-table-column>
						<a-table-column title="Asset files">
							<template slot-scope="scope">
								<div class="by_assets_name_checkbox">
									<a-checkbox-group
										:options="scope.files[0]"
										v-model="checkedassetname[scope.id]"
										style="display: flex;flex-wrap: wrap;"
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
						<a-icon
							type="cloud"
							style="vertical-align: baseline;"
						/>
						By Remote Dir
					</span>
					<div class="center_middle">
						<span class="text_left">Work Dir:</span>
						<a-input-search
							id="choosefileid"
							style="width:80%"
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
						v-show="divfileVisible==true"
						style="margin-top:20px"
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
					<div
						class="center_middle"
						style="margin-top: 30px;"
					>
						<span class="text_left">Search:</span>
						<a-input
							placeholder="Filter Score Files"
							v-model="searchcontent"
							v-on:input="changesearchcontent"
							size="large"
							style="width:80%"
						>
							<a-icon
								slot="prefix"
								type="search"
							/>
						</a-input>

					</div>
					<div class="center_middle">
						<a-spin
							tip="Loading..."
							:spinning="loadscorefiles"
							style="margin-top:30px;margin-bottom:20px;"
						>
						</a-spin>
					</div>
					<div
						class="center_middle"
						style="margin-top:30px; align-items: baseline;"
					>
						<span class="text_left">Chosen Files:</span>
						<div style="width:80%">
							<a-tag
								style="margin-left:10px;margin-bottom:5px"
								v-for="tag in checkedremotenames"
								:key="tag"
								closable
								:disable-transitions="false"
								type="success"
								@close="closechosenfiletag(tag)"
							>{{tag}}</a-tag>
						</div>
					</div>

					<div
						class="center_middle"
						style="margin-top:30px; align-items: baseline;"
					>

						<span class="text_left">Score Files:</span>
						<a-checkbox-group
							:options="tablescorefiles"
							v-model="checkedremotenames"
							style="width: 80%;display: flex;flex-wrap: wrap; "
						>
						</a-checkbox-group>
					</div>
				</a-tab-pane>
				<!--end of  By Remote Dir -->
			</a-tabs>
		</a-modal>
	</div>
</template>