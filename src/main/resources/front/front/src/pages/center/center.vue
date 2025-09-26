<template>
<div class="center-preview" :style='{"width":"100%","padding":"0 10%","margin":"10px auto","position":"relative","background":"none"}'>
  <div class="title" :style='{"margin":"0 auto","color":"#fff","textAlign":"center","background":"url(http://codegen.caihongy.cn/20240120/777684ebe3104d3cb040057bea6e001c.png) center center/100% 100% no-repeat","width":"100%","fontSize":"20px","lineHeight":"54px"}'>{{ title }}</div>
	
	<div class="info" :style='{"padding":"20px 60px","boxShadow":"none","margin":"20px auto","borderRadius":"10px","alignItems":"center","flexWrap":"wrap","background":"#FFEBE0","display":"flex","width":"100%","height":"auto"}'>
		<div :style='{"borderColor":"#efefef","color":"#333","borderWidth":"0 0 1px 0","display":"none","width":"100%","lineHeight":"44px","fontSize":"15px","borderStyle":"solid","height":"44px"}'>个人信息</div>
		<div :style='{"borderColor":"#efefef","borderWidth":"0","display":"flex","width":"auto","fontSize":0,"borderStyle":"solid","justifyContent":"flex-end","height":"auto","order":"2"}' v-if="userTableName=='yonghu'">
			<el-image :style='{"margin":"0","borderColor":"#efefef","objectFit":"cover","borderRadius":"100%","borderWidth":"0 0 1px 0","display":"block","width":"80px","borderStyle":"solid","height":"80px"}' :src="sessionForm.touxiang?baseUrl + sessionForm.touxiang:require('@/assets/avator.png')" fit="cover"></el-image>
		</div>
		<div :style='{"borderColor":"#efefef","borderWidth":"0","display":"flex","width":"auto","fontSize":0,"borderStyle":"solid","justifyContent":"flex-end","height":"auto","order":"2"}' v-if="userTableName=='jiaoshi'">
			<el-image :style='{"margin":"0","borderColor":"#efefef","objectFit":"cover","borderRadius":"100%","borderWidth":"0 0 1px 0","display":"block","width":"80px","borderStyle":"solid","height":"80px"}' :src="sessionForm.zhaopian?baseUrl + sessionForm.zhaopian:require('@/assets/avator.png')" fit="cover"></el-image>
		</div>
		<div :style='{"padding":"0 20px","borderColor":"#efefef","borderWidth":"0","display":"flex","width":"50%","lineHeight":"40px","borderStyle":"solid","height":"auto","order":"3"}' v-if="userTableName=='yonghu'">
			<span class="icon iconfont icon-shouye-zhihui" :style='{"padding":"0 5px","fontSize":"14px","color":"#333","display":"none"}'></span>
			<div :style='{"color":"#333","fontSize":"14px","display":"none"}'>用户账号</div>
			<div :style='{"fontSize":"16px","color":"#000","textAlign":"left","fontWeight":"bold"}'>{{sessionForm.yonghuzhanghao}}</div>
		</div>
		<div :style='{"padding":"0 20px","borderColor":"#efefef","borderWidth":"0","display":"flex","width":"calc(50% - 80px)","lineHeight":"30px","borderStyle":"solid","height":"auto","order":"1"}' v-if="userTableName=='yonghu'">
			<span class="icon iconfont icon-shouye-zhihui" :style='{"padding":"0 5px","fontSize":"14px","color":"#333","display":"none"}'></span>
			<div :style='{"color":"#333","fontSize":"14px","display":"none"}'>用户姓名</div>
			<div :style='{"padding":"0 20px","fontSize":"14px","color":"#fff","borderRadius":"5px","textAlign":"left","background":"#3554A4"}'>{{sessionForm.yonghuxingming}}</div>
		</div>
		<div :style='{"padding":"0 20px","borderColor":"#efefef","margin":"50px 0 0","alignItems":"center","flexDirection":"column","display":"flex","justifyContent":"center","borderRadius":"20px 0 0 20px","borderWidth":"0","background":"rgba(255, 255, 255, 0.80)","width":"25%","lineHeight":"30px","borderStyle":"solid","height":"180px","order":"4"}' v-if="userTableName=='yonghu'">
			<span class="icon iconfont icon-shouye-zhihui" :style='{"padding":"0 5px","fontSize":"14px","color":"#3554A4","display":"none"}'></span>
			<div :style='{"color":"#3554A4","fontSize":"15px","display":"block"}'>手机号</div>
			<div :style='{"color":"#3554A4","textAlign":"center","fontSize":"15px"}'>{{sessionForm.shoujihao}}</div>
		</div>
		<div :style='{"padding":"0 20px","borderColor":"#efefef","margin":"50px 0 0","alignItems":"center","flexDirection":"column","display":"flex","justifyContent":"center","borderWidth":"0","background":"rgba(255, 255, 255, 0.80)","width":"25%","lineHeight":"30px","borderStyle":"solid","height":"180px","order":"5"}' v-if="userTableName=='yonghu'">
			<span class="icon iconfont icon-shouye-zhihui" :style='{"padding":"0 5px","fontSize":"14px","color":"#333","display":"none"}'></span>
			<div :style='{"color":"#3554A4","fontSize":"15px"}'>性别</div>
			<div :style='{"color":"#3554A4","textAlign":"center","fontSize":"15px"}'>{{sessionForm.xingbie}}</div>
		</div>
		<div :style='{"padding":"0 20px","borderColor":"#efefef","borderWidth":"0","display":"flex","width":"50%","lineHeight":"40px","borderStyle":"solid","height":"auto","order":"3"}' v-if="userTableName=='jiaoshi'">
			<span class="icon iconfont icon-shouye-zhihui" :style='{"padding":"0 5px","fontSize":"14px","color":"#333","display":"none"}'></span>
			<div :style='{"color":"#333","fontSize":"14px","display":"none"}'>教师账号</div>
			<div :style='{"fontSize":"16px","color":"#000","textAlign":"left","fontWeight":"bold"}'>{{sessionForm.jiaoshizhanghao}}</div>
		</div>
		<div :style='{"padding":"0 20px","borderColor":"#efefef","borderWidth":"0","display":"flex","width":"calc(50% - 80px)","lineHeight":"30px","borderStyle":"solid","height":"auto","order":"1"}' v-if="userTableName=='jiaoshi'">
			<span class="icon iconfont icon-shouye-zhihui" :style='{"padding":"0 5px","fontSize":"14px","color":"#333","display":"none"}'></span>
			<div :style='{"color":"#333","fontSize":"14px","display":"none"}'>教师姓名</div>
			<div :style='{"padding":"0 20px","fontSize":"14px","color":"#fff","borderRadius":"5px","textAlign":"left","background":"#3554A4"}'>{{sessionForm.jiaoshixingming}}</div>
		</div>
		<div :style='{"padding":"0 20px","borderColor":"#efefef","margin":"50px 0 0","alignItems":"center","flexDirection":"column","display":"flex","justifyContent":"center","borderRadius":"20px 0 0 20px","borderWidth":"0","background":"rgba(255, 255, 255, 0.80)","width":"25%","lineHeight":"30px","borderStyle":"solid","height":"180px","order":"4"}' v-if="userTableName=='jiaoshi'">
			<span class="icon iconfont icon-shouye-zhihui" :style='{"padding":"0 5px","fontSize":"14px","color":"#3554A4","display":"none"}'></span>
			<div :style='{"color":"#3554A4","fontSize":"15px","display":"block"}'>年龄</div>
			<div :style='{"color":"#3554A4","textAlign":"center","fontSize":"15px"}'>{{sessionForm.nianling}}</div>
		</div>
		<div :style='{"padding":"0 20px","borderColor":"#efefef","margin":"50px 0 0","alignItems":"center","flexDirection":"column","display":"flex","justifyContent":"center","borderWidth":"0","background":"rgba(255, 255, 255, 0.80)","width":"25%","lineHeight":"30px","borderStyle":"solid","height":"180px","order":"5"}' v-if="userTableName=='jiaoshi'">
			<span class="icon iconfont icon-shouye-zhihui" :style='{"padding":"0 5px","fontSize":"14px","color":"#333","display":"none"}'></span>
			<div :style='{"color":"#3554A4","fontSize":"15px"}'>毕业院校</div>
			<div :style='{"color":"#3554A4","textAlign":"center","fontSize":"15px"}'>{{sessionForm.biyeyuanxiao}}</div>
		</div>
		<div :style='{"padding":"0 20px","borderColor":"#efefef","margin":"50px 0 0","alignItems":"center","flexDirection":"column","display":"flex","justifyContent":"center","borderWidth":"0","background":"rgba(255,255,255,.8)","width":"25%","lineHeight":"30px","borderStyle":"solid","height":"180px","order":"6"}' v-if="userTableName=='jiaoshi'">
			<span class="icon iconfont icon-shouye-zhihui" :style='{"padding":"0 5px","fontSize":"14px","color":"#333","display":"none"}'></span>
			<div :style='{"color":"#3554A4","fontSize":"15px"}'>专业</div>
			<div :style='{"color":"#3554A4","textAlign":"center","fontSize":"15px"}'>{{sessionForm.zhuanye}}</div>
		</div>
		
	</div>

	<!-- H5移动端专用的个人信息展示 -->
	<div class="mobile-user-info" v-if="userTableName=='yonghu' && mobileActiveTab === 'info'">
		<div class="info-item">
			<span class="info-label">用户姓名：</span>
			<span class="info-value">{{sessionForm.yonghuxingming}}</span>
		</div>
		<div class="info-item">
			<span class="info-label">用户账号：</span>
			<span class="info-value">{{sessionForm.yonghuzhanghao}}</span>
		</div>
		<div class="info-item">
			<span class="info-label">手机号：</span>
			<span class="info-value">{{sessionForm.shoujihao}}</span>
		</div>
		<div class="info-item">
			<span class="info-label">性别：</span>
			<span class="info-value">{{sessionForm.xingbie}}</span>
		</div>
		<!-- 编辑和返回按钮 -->
		<div class="info-actions">
			<el-button type="primary" @click="mobileActiveTab = 'edit-info'" class="mobile-btn mobile-btn-primary">
				<i class="el-icon-edit"></i>编辑信息
			</el-button>
			<el-button @click="mobileActiveTab = null" class="mobile-btn mobile-btn-cancel">
				<i class="el-icon-back"></i>返回
			</el-button>
		</div>
	</div>

	<div class="mobile-user-info" v-if="userTableName=='jiaoshi' && mobileActiveTab === 'info'">
		<div class="info-item">
			<span class="info-label">教师姓名：</span>
			<span class="info-value">{{sessionForm.jiaoshixingming}}</span>
		</div>
		<div class="info-item">
			<span class="info-label">教师账号：</span>
			<span class="info-value">{{sessionForm.jiaoshizhanghao}}</span>
		</div>
		<div class="info-item">
			<span class="info-label">年龄：</span>
			<span class="info-value">{{sessionForm.nianling}}</span>
		</div>
		<div class="info-item">
			<span class="info-label">毕业院校：</span>
			<span class="info-value">{{sessionForm.biyeyuanxiao}}</span>
		</div>
		<div class="info-item">
			<span class="info-label">专业：</span>
			<span class="info-value">{{sessionForm.zhuanye}}</span>
		</div>
		<!-- 编辑和返回按钮 -->
		<div class="info-actions">
			<el-button type="primary" @click="mobileActiveTab = 'edit-info'" class="mobile-btn mobile-btn-primary">
				<i class="el-icon-edit"></i>编辑信息
			</el-button>
			<el-button @click="mobileActiveTab = null" class="mobile-btn mobile-btn-cancel">
				<i class="el-icon-back"></i>返回
			</el-button>
		</div>
	</div>

	<!-- H5移动端功能网格 -->
	<div class="mobile-function-grid" v-show="isMobile">
		<div class="function-item" @click="handleMobileClick('个人中心')">
			<i class="el-icon-user"></i>
			<span>个人中心</span>
		</div>
		<div class="function-item" @click="handleMobileClick('修改密码')">
			<i class="el-icon-lock"></i>
			<span>修改密码</span>
		</div>
		<div class="function-item" @click="handleMobileClick('考试记录')">
			<i class="el-icon-document"></i>
			<span>考试记录</span>
		</div>
		<div class="function-item" @click="handleMobileClick('错题本')">
			<i class="el-icon-warning"></i>
			<span>错题本</span>
		</div>
		<div class="function-item" @click="handleMobileClick('我的收藏')">
			<i class="el-icon-star-off"></i>
			<span>我的收藏</span>
		</div>
		<div class="function-item" v-for="(item,index) in menuList" :key="index" v-if="hasBack(item.menu)" @click="handleMobileClick(item.child[0].tableName)">
			<i class="el-icon-menu"></i>
			<span>{{item.child[0].menu}}</span>
		</div>
	</div>

	<!-- H5移动端表单显示区域 -->
	<div class="mobile-form-container" v-if="mobileActiveTab === 'edit-info' || mobileActiveTab === 'password'">
		<!-- 个人信息编辑表单 -->
		<div v-if="mobileActiveTab === 'edit-info'" class="mobile-form-content">
			<div class="mobile-form-title">个人信息</div>
			<el-form class="mobile-form" ref="sessionForm" :model="sessionForm" :rules="rules" label-width="80px">
				<el-form-item v-if="userTableName=='yonghu'" label="用户账号" prop="yonghuzhanghao">
					<el-input v-model="sessionForm.yonghuzhanghao" placeholder="用户账号" readonly></el-input>
				</el-form-item>
				<el-form-item v-if="userTableName=='yonghu'" label="用户姓名" prop="yonghuxingming">
					<el-input v-model="sessionForm.yonghuxingming" placeholder="用户姓名"></el-input>
				</el-form-item>
				<el-form-item v-if="userTableName=='yonghu'" label="头像">
					<file-upload
					tip="点击上传头像"
					action="file/upload"
					:limit="1"
					:multiple="true"
					:fileUrls="sessionForm.touxiang?sessionForm.touxiang:''"
					@change="yonghutouxiangHandleAvatarSuccess"
					></file-upload>
				</el-form-item>
				<el-form-item v-if="userTableName=='yonghu'" label="手机号" prop="shoujihao">
					<el-input v-model="sessionForm.shoujihao" placeholder="手机号"></el-input>
				</el-form-item>
				<el-form-item v-if="userTableName=='yonghu'" label="性别">
					<el-select v-model="sessionForm.xingbie" placeholder="请选择性别">
						<el-option v-for="(item, index) in dynamicProp.xingbie" :key="index" :label="item" :value="item"></el-option>
					</el-select>
				</el-form-item>
				<el-form-item v-if="userTableName=='jiaoshi'" label="教师账号" prop="jiaoshizhanghao">
					<el-input v-model="sessionForm.jiaoshizhanghao" placeholder="教师账号" readonly></el-input>
				</el-form-item>
				<el-form-item v-if="userTableName=='jiaoshi'" label="教师姓名" prop="jiaoshixingming">
					<el-input v-model="sessionForm.jiaoshixingming" placeholder="教师姓名"></el-input>
				</el-form-item>
				<el-form-item v-if="userTableName=='jiaoshi'" label="照片">
					<file-upload
					tip="点击上传照片"
					action="file/upload"
					:limit="1"
					:multiple="true"
					:fileUrls="sessionForm.zhaopian?sessionForm.zhaopian:''"
					@change="jiaoshizhaopianHandleAvatarSuccess"
					></file-upload>
				</el-form-item>
				<el-form-item v-if="userTableName=='jiaoshi'" label="年龄" prop="nianling">
					<el-input v-model="sessionForm.nianling" placeholder="年龄"></el-input>
				</el-form-item>
				<el-form-item v-if="userTableName=='jiaoshi'" label="毕业院校" prop="biyeyuanxiao">
					<el-input v-model="sessionForm.biyeyuanxiao" placeholder="毕业院校"></el-input>
				</el-form-item>
				<el-form-item v-if="userTableName=='jiaoshi'" label="专业" prop="zhuanye">
					<el-input v-model="sessionForm.zhuanye" placeholder="专业"></el-input>
				</el-form-item>
				<el-form-item class="form-buttons">
					<div class="button-group">
						<el-button type="primary" @click="onSubmit('sessionForm')" class="mobile-btn mobile-btn-primary">
							<i class="el-icon-check"></i>更新信息
						</el-button>
						<div class="secondary-buttons">
							<el-button type="danger" @click="logout" class="mobile-btn mobile-btn-secondary">
								<i class="el-icon-switch-button"></i>退出登录
							</el-button>
							<el-button @click="mobileActiveTab = null" class="mobile-btn mobile-btn-cancel">
								<i class="el-icon-back"></i>返回
							</el-button>
						</div>
					</div>
				</el-form-item>
			</el-form>
		</div>

		<!-- 修改密码表单 -->
		<div v-if="mobileActiveTab === 'password'" class="mobile-form-content">
			<div class="mobile-form-title">修改密码</div>
			<el-form class="mobile-form" ref="passwordForm" :model="passwordForm" :rules="passwordRules" label-width="80px">
				<el-form-item label="原密码" prop="password">
					<el-input type="password" v-model="passwordForm.password" placeholder="原密码"></el-input>
				</el-form-item>
				<el-form-item label="新密码" prop="newpassword">
					<el-input type="password" v-model="passwordForm.newpassword" placeholder="新密码"></el-input>
				</el-form-item>
				<el-form-item label="确认密码" prop="repassword">
					<el-input type="password" v-model="passwordForm.repassword" placeholder="确认密码"></el-input>
				</el-form-item>
				<el-form-item class="form-buttons">
					<div class="button-group">
						<el-button type="primary" @click="updatePassword" class="mobile-btn mobile-btn-primary">
							<i class="el-icon-lock"></i>修改密码
						</el-button>
						<el-button @click="mobileActiveTab = null" class="mobile-btn mobile-btn-cancel">
							<i class="el-icon-back"></i>返回
						</el-button>
					</div>
				</el-form-item>
			</el-form>
		</div>
	</div>

    <el-tabs tab-position="left" :style='{"width":"100%","margin":"30px auto","borderRadius":"10px","flexWrap":"wrap","background":"#fff","display":"flex"}' @tab-click="handleClick">
      <el-tab-pane label="个人中心">
        <el-form class="center-preview-pv" ref="sessionForm" :model="sessionForm" :rules="rules" label-width="80px">
          <el-form-item :style='{"width":"100%","padding":"10px","margin":"0 auto 10px","background":"none","display":"block"}' v-if="userTableName=='yonghu'" label="用户账号" prop="yonghuzhanghao">
            <el-input v-model="sessionForm.yonghuzhanghao" placeholder="用户账号" readonly></el-input>
          </el-form-item>
          <el-form-item :style='{"width":"100%","padding":"10px","margin":"0 auto 10px","background":"none","display":"block"}' v-if="userTableName=='yonghu'" label="用户姓名" prop="yonghuxingming">
            <el-input v-model="sessionForm.yonghuxingming" placeholder="用户姓名" ></el-input>
          </el-form-item>
          <el-form-item :style='{"width":"100%","padding":"10px","margin":"0 auto 10px","background":"none","display":"block"}' v-if="userTableName=='yonghu'" label="头像">
			<file-upload
			tip="点击上传头像"
			action="file/upload"
			:limit="1"
			:multiple="true"
			:fileUrls="sessionForm.touxiang?sessionForm.touxiang:''"
			@change="yonghutouxiangHandleAvatarSuccess"
			></file-upload>
          </el-form-item>
          <el-form-item :style='{"width":"100%","padding":"10px","margin":"0 auto 10px","background":"none","display":"block"}' v-if="userTableName=='yonghu'" label="手机号" prop="shoujihao">
            <el-input v-model="sessionForm.shoujihao" placeholder="手机号" ></el-input>
          </el-form-item>
          <el-form-item :style='{"width":"100%","padding":"10px","margin":"0 auto 10px","background":"none","display":"block"}' v-if="userTableName=='yonghu'" label="性别">
            <el-select v-model="sessionForm.xingbie" placeholder="请选择性别" >
              <el-option v-for="(item, index) in dynamicProp.xingbie" :key="index" :label="item" :value="item"></el-option>
            </el-select>
          </el-form-item>
          <el-form-item :style='{"width":"100%","padding":"10px","margin":"0 auto 10px","background":"none","display":"block"}' v-if="userTableName=='jiaoshi'" label="教师账号" prop="jiaoshizhanghao">
            <el-input v-model="sessionForm.jiaoshizhanghao" placeholder="教师账号" readonly></el-input>
          </el-form-item>
          <el-form-item :style='{"width":"100%","padding":"10px","margin":"0 auto 10px","background":"none","display":"block"}' v-if="userTableName=='jiaoshi'" label="教师姓名" prop="jiaoshixingming">
            <el-input v-model="sessionForm.jiaoshixingming" placeholder="教师姓名" ></el-input>
          </el-form-item>
          <el-form-item :style='{"width":"100%","padding":"10px","margin":"0 auto 10px","background":"none","display":"block"}' v-if="userTableName=='jiaoshi'" label="照片">
			<file-upload
			tip="点击上传照片"
			action="file/upload"
			:limit="1"
			:multiple="true"
			:fileUrls="sessionForm.zhaopian?sessionForm.zhaopian:''"
			@change="jiaoshizhaopianHandleAvatarSuccess"
			></file-upload>
          </el-form-item>
          <el-form-item :style='{"width":"100%","padding":"10px","margin":"0 auto 10px","background":"none","display":"block"}' v-if="userTableName=='jiaoshi'" label="年龄" prop="nianling">
            <el-input v-model="sessionForm.nianling" placeholder="年龄" ></el-input>
          </el-form-item>
          <el-form-item :style='{"width":"100%","padding":"10px","margin":"0 auto 10px","background":"none","display":"block"}' v-if="userTableName=='jiaoshi'" label="毕业院校" prop="biyeyuanxiao">
            <el-input v-model="sessionForm.biyeyuanxiao" placeholder="毕业院校" ></el-input>
          </el-form-item>
          <el-form-item :style='{"width":"100%","padding":"10px","margin":"0 auto 10px","background":"none","display":"block"}' v-if="userTableName=='jiaoshi'" label="专业" prop="zhuanye">
            <el-input v-model="sessionForm.zhuanye" placeholder="专业" ></el-input>
          </el-form-item>
          <el-form-item :style='{"padding":"0","margin":"0","justifyContent":"center","display":"flex"}'>
            <el-button :style='{"border":"0","cursor":"pointer","padding":"0 10px","margin":"0 20px 0 0","outline":"none","color":"rgba(255, 255, 255, 1)","borderRadius":"5px","background":"#FE6917","width":"auto","lineHeight":"30px","fontSize":"14px","height":"30px"}' type="primary" @click="onSubmit('sessionForm')">更新信息</el-button>
            <el-button :style='{"border":"0","cursor":"pointer","padding":"0 10px","margin":"0","outline":"none","color":"#fff","borderRadius":"5px","background":"#9E9E9E","width":"auto","lineHeight":"30px","fontSize":"14px","height":"30px"}' type="danger" @click="logout">退出登录</el-button>
          </el-form-item>
        </el-form>
      </el-tab-pane>
	  <el-tab-pane label="修改密码">
		<el-form class="center-preview-pv" ref="passwordForm" :model="passwordForm" :rules="passwordRules" label-width="80px">
			<el-form-item :style='{"width":"100%","padding":"10px","margin":"0 auto 10px","background":"none","display":"block"}' label="原密码" prop="password">
			  <el-input type="password" v-model="passwordForm.password" placeholder="原密码"></el-input>
			</el-form-item>
			<el-form-item :style='{"width":"100%","padding":"10px","margin":"0 auto 10px","background":"none","display":"block"}' label="新密码" prop="newpassword">
			  <el-input type="password" v-model="passwordForm.newpassword" placeholder="新密码"></el-input>
			</el-form-item>
			<el-form-item :style='{"width":"100%","padding":"10px","margin":"0 auto 10px","background":"none","display":"block"}' label="确认密码" prop="repassword">
			  <el-input type="password" v-model="passwordForm.repassword" placeholder="确认密码"></el-input>
			</el-form-item>
			<el-form-item :style='{"padding":"0","margin":"0","justifyContent":"center","display":"flex"}'>
			  <el-button :style='{"border":"0","cursor":"pointer","padding":"0 10px","margin":"0 20px 0 0","outline":"none","color":"rgba(255, 255, 255, 1)","borderRadius":"5px","background":"#FE6917","width":"auto","lineHeight":"30px","fontSize":"14px","height":"30px"}' type="primary" @click="updatePassword">修改密码</el-button>
			</el-form-item>
		</el-form>
	  </el-tab-pane>
		<el-tab-pane v-for="(item,index) in menuList" :key="index" v-if="hasBack(item.menu)" :label="item.child[0].menu" :name="item.child[0].tableName"></el-tab-pane>
      <el-tab-pane label="考试记录"></el-tab-pane>
      <el-tab-pane label="错题本"></el-tab-pane>
      <el-tab-pane label="我的收藏"></el-tab-pane>
    </el-tabs>

</div>
</template>

<script>
  import config from '@/config/config'
  import menu from '@/config/menu'
  import Vue from 'vue'
  export default {
    //数据集合
    data() {
      return {
        title: '个人中心',
        baseUrl: config.baseUrl,
        sessionForm: {},
		passwordForm: {},
		passwordRules: {
			password: [
				{
					required: true,
					message: "密码不能为空",
					trigger: "blur"
				}
			],
			newpassword: [
				{
					required: true,
					message: "新密码不能为空",
					trigger: "blur"
				}
			],
			repassword: [
				{
					required: true,
					message: "确认密码不能为空",
					trigger: "blur"
				}
			]
		},
        rules: {},
		menuList: [],
        disabled: false,
        uploadUrl: config.baseUrl + 'file/upload',
        imageUrl: '',
        headers: {Token: localStorage.getItem('frontToken')},
        userTableName: localStorage.getItem('UserTableName'),
        dynamicProp: {},
        mobileActiveTab: null, // 移动端当前显示的标签：null（不显示）, info, password
        isMobile: false, // 移动端检测
      }
    },
    created() {
		this.checkMobile();
		window.addEventListener('resize', this.checkMobile);
		let menus = menu.list()
		for(let x in menus){
			if(menus[x].tableName == this.userTableName){
				this.menuList = menus[x].backMenu
			}
		}
		if ('yonghu' == this.userTableName) {
			this.$set(this.sessionForm, 'yonghuzhanghao', null);
		}
		if ('yonghu' == this.userTableName) {
			this.$set(this.sessionForm, 'mima', null);
		}
		if ('yonghu' == this.userTableName) {
			this.$set(this.sessionForm, 'yonghuxingming', null);
		}
		if ('yonghu' == this.userTableName) {
			this.$set(this.sessionForm, 'touxiang', null);
		}
		if ('yonghu' == this.userTableName) {
			this.$set(this.sessionForm, 'shoujihao', null);
		}
		if ('yonghu' == this.userTableName) {
			this.$set(this.sessionForm, 'xingbie', null);
		}
		if ('jiaoshi' == this.userTableName) {
			this.$set(this.sessionForm, 'jiaoshizhanghao', null);
		}
		if ('jiaoshi' == this.userTableName) {
			this.$set(this.sessionForm, 'mima', null);
		}
		if ('jiaoshi' == this.userTableName) {
			this.$set(this.sessionForm, 'jiaoshixingming', null);
		}
		if ('jiaoshi' == this.userTableName) {
			this.$set(this.sessionForm, 'zhaopian', null);
		}
		if ('jiaoshi' == this.userTableName) {
			this.$set(this.sessionForm, 'nianling', null);
		}
		if ('jiaoshi' == this.userTableName) {
			this.$set(this.sessionForm, 'biyeyuanxiao', null);
		}
		if ('jiaoshi' == this.userTableName) {
			this.$set(this.sessionForm, 'zhuanye', null);
		}

      if ('yonghu' == this.userTableName) {
        this.$set(this.rules, 'yonghuzhanghao', [{ required: true, message: '请输入用户账号', trigger: 'blur' }]);
      }
      if ('yonghu' == this.userTableName) {
        this.$set(this.rules, 'mima', [{ required: true, message: '请输入密码', trigger: 'blur' }]);
      }
      if ('yonghu' == this.userTableName) {
        this.$set(this.rules, 'yonghuxingming', [{ required: true, message: '请输入用户姓名', trigger: 'blur' }]);
      }
			if ('yonghu' == this.userTableName) {
        this.$set(this.rules, 'shoujihao', [{ required: false, validator: this.$validate.isMobile, trigger: 'blur' }]);
      }

      this.init();
      this.sessionForm = JSON.parse(localStorage.getItem('sessionForm'))
    },
    beforeDestroy() {
      window.removeEventListener('resize', this.checkMobile);
    },
    //方法集合
    methods: {
      init() {
        if ('yonghu' == this.userTableName) {
          this.dynamicProp.xingbie = '男,女'.split(',');
        }
      },
	  setSession(){
		  localStorage.setItem('sessionForm',JSON.stringify(this.sessionForm))
	  },
      onSubmit(formName) {
		if(`yonghu` == this.userTableName && this.sessionForm.touxiang!=null){
			this.sessionForm.touxiang = this.sessionForm.touxiang.replace(new RegExp(this.$config.baseUrl,"g"),"");
		}
		if(`jiaoshi` == this.userTableName && this.sessionForm.zhaopian!=null){
			this.sessionForm.zhaopian = this.sessionForm.zhaopian.replace(new RegExp(this.$config.baseUrl,"g"),"");
		}
        this.$refs[formName].validate((valid) => {
			if (valid) {
				this.$http.post(this.userTableName + '/update', this.sessionForm).then(res => {
					if (res.data.code == 0) {
						this.setSession()
						this.$message({
							message: '更新成功',
							type: 'success',
							duration: 1500
						});
					}
				});
			} else {
				return false;
			}
        });
      },
      yonghutouxiangHandleAvatarSuccess(fileUrls) {
        this.sessionForm.touxiang = fileUrls;
      },
      jiaoshizhaopianHandleAvatarSuccess(fileUrls) {
        this.sessionForm.zhaopian = fileUrls;
      },
      handleClick(tab, event) {
        switch(event.target.outerText) {
          case '个人中心':
            tab.$router.push('/index/center');
            break;
          case '修改密码':
            this.passwordForm = {
				password: '',
				newpassword: '',
				repassword: '',
			}
			this.$forceUpdate()
            break;
          case '考试记录':
            tab.$router.push('/index/examList');
            break;
          case '错题本':
            tab.$router.push('/index/examRecord/0');
            break;
          case '我的收藏':
            localStorage.setItem('storeupType', 1);
            tab.$router.push('/index/storeup');
            break;
		  default:
		  	tab.$router.push(`/index/${tab.name}?centerType=1`);
        }

        this.title = event.target.outerText;
      },
	  async updatePassword(){
			this.$refs["passwordForm"].validate(async valid => {
				if (valid) {
					var password = "";
					if (this.sessionForm.mima) {
						password = this.sessionForm.mima;
					} else if (this.sessionForm.password) {
						password = this.sessionForm.password;
					}
					var nowpassword = ''
					await this.$http.get('encrypt/md5?text=' + this.passwordForm.password,).then(res=>{
						if(res.data&&res.data.code==0){
							nowpassword = res.data.data
						}
					})
					if(nowpassword!=password){
						this.$message.error("原密码错误");
						return;
					}
					if (this.passwordForm.newpassword != this.passwordForm.repassword) {
						this.$message.error("两次密码输入不一致");
						return;
					}
					if (this.userTableName == 'yonghu') {
					}
					this.sessionForm.password = this.passwordForm.newpassword;
					this.sessionForm.mima = this.passwordForm.newpassword;
					this.$http.post(`${this.userTableName}/update`,this.sessionForm).then(({data})=>{
						if (data && data.code === 0) {
							this.$message({
								message: "修改密码成功,下次登录系统生效",
								type: "success",
								duration: 1500,
								onClose: () => {
								}
							});
							this.setSession()
						} else {
							this.$message.error(data.msg);
						}
					});
				}
			})
	  },
      logout() {
        localStorage.clear();
        Vue.http.headers.common['Token'] = "";
        this.$router.push('/index/home');
        this.activeIndex = '0'
        localStorage.setItem('keyPath', this.activeIndex)
        this.$forceUpdate()
        this.$message({
            message: '登出成功',
            type: 'success',
            duration: 1500,
        });
      },
	  hasBack(name){
		  switch(name){
			case '试题库管理':
				return false
				break;
			case '试题管理':
				return false
				break;
			case '我的收藏管理':
				return false
				break;
			default:
				return true
		  }
	  },
	  // 移动端功能网格点击处理
	  handleMobileClick(functionName) {
		  switch(functionName) {
			case '个人中心':
				this.mobileActiveTab = 'info';
				this.title = '个人信息';
				break;
			case '修改密码':
				this.passwordForm = {
					password: '',
					newpassword: '',
					repassword: '',
				}
				this.mobileActiveTab = 'password';
				this.title = '修改密码';
				break;
			case '考试记录':
				this.$router.push('/index/examList');
				break;
			case '错题本':
				this.$router.push('/index/examRecord/0');
				break;
			case '我的收藏':
				localStorage.setItem('storeupType', 1);
				this.$router.push('/index/storeup');
				break;
			default:
				this.$router.push(`/index/${functionName}?centerType=1`);
		  }
	  },
	  checkMobile() {
		this.isMobile = window.innerWidth <= 768;
	  }
    }
  }
</script>

<style rel="stylesheet/scss" lang="scss" scoped>
  .center-preview {
  
    .el-tabs {
      & ::v-deep .el-tabs__header {
		.el-tabs__nav{
			overflow: auto;
		}
		::-webkit-scrollbar {
		  -webkit-appearance: none;
		  width: 6px;
		  height: 6px;
		}
		::-webkit-scrollbar-track {
		  background: rgba(0, 0, 0, 0.1);
		  border-radius: 0;
		}
		::-webkit-scrollbar-thumb {
		  cursor: pointer;
		  border-radius: 5px;
		  background: rgba(0, 0, 0, 0.15);
		  transition: color 0.2s ease;
		}
		::-webkit-scrollbar-thumb:hover {
		  background: rgba(0, 0, 0, 0.3);
		}
        .el-tabs__nav-wrap {
          margin: 0;
  
          &::after {
            content: none;
          }
        }
  
        .el-tabs__active-bar {
          display: none !important;
        }
      }
  
      .center-preview-pv {
        .el-date-editor.el-input {
          width: auto;
        }
  
        .balance {
          .el-input {
            width: auto;
          }
        }
      }
    }
  }
  
  .center-preview .el-tabs ::v-deep .el-tabs__header {
	padding: 20px 0;
	margin: 0;
	background: #fff;
	width: 100%;
	border-color: #eee;
	border-width: 0 1px 0 0;
	position: relative;
	float: left;
	border-style: solid;
  }
  
  .center-preview .el-tabs ::v-deep .el-tabs__header .el-tabs__item {
  	border: 1px solid #fff;
  	padding: 0 10px;
  	margin: 0 30px;
  	color: #000;
  	font-weight: 500;
  	display: inline-block;
  	font-size: 15px;
  	line-height: 60px;
  	background: none;
  	border-width: 0 0 5px;
  	position: relative;
  	text-align: center;
  	height: 60px;
  }
  
  .center-preview .el-tabs ::v-deep .el-tabs__header .el-tabs__item:hover {
  	border: 1px solid #3554A4;
  	padding: 0 10px;
  	margin: 0 30px;
  	color: #3554A4;
  	font-weight: bold;
  	display: inline-block;
  	font-size: 15px;
  	line-height: 60px;
  	border-radius: 0 0 5px 5px;
  	background: none;
  	border-width: 0 0 5px;
  	position: relative;
  	text-align: center;
  	height: 60px;
  }
  
  .center-preview .el-tabs ::v-deep .el-tabs__header .el-tabs__item.is-active {
  	border: 1px solid #3554A4;
  	padding: 0 10px;
  	margin: 0 30px;
  	color: #3554A4;
  	font-weight: bold;
  	display: inline-block;
  	font-size: 15px;
  	line-height: 60px;
  	border-radius: 0 0 5px 5px;
  	background: none;
  	border-width: 0 0 5px;
  	position: relative;
  	text-align: center;
  	height: 60px;
  }
  
  .center-preview .el-tabs ::v-deep .el-tabs__content {
  	padding: 10px;
  	background: #fff;
  	width: 100%;
  }
  .center-preview .el-tabs ::v-deep .el-tabs__content .el-tab-pane {
  	width: 100%;
  }
  
  .center-preview-pv .el-form-item ::v-deep .el-form-item__label {
  	padding: 0 10px 0 0;
  	color: #000;
  	font-weight: 500;
  	width: 80px;
  	font-size: 14px;
  	line-height: 40px;
  	text-align: right;
  }
  
  .center-preview-pv .el-form-item .el-form-item__content {
    margin-left: 80px;
  }
  
  .center-preview-pv .el-input ::v-deep .el-input__inner {
  	border: 1px solid #E2E3E5;
  	border-radius: 0;
  	padding: 0 12px;
  	box-shadow: none;
  	outline: none;
  	color: #000;
  	width: 600px;
  	font-size: 14px;
  	height: 40px;
  }
  
  .center-preview-pv .el-select ::v-deep .el-input__inner {
  	border: 1px solid #E2E3E5;
  	border-radius: 0;
  	padding: 0 12px;
  	box-shadow: none;
  	outline: none;
  	color: #000;
  	width: 600px;
  	font-size: 14px;
  	height: 40px;
  }
  
  .center-preview-pv .el-date-editor ::v-deep .el-input__inner {
  	border: 1px  solid #E2E3E5;
  	border-radius: 0;
  	padding: 0 10px 0 30px;
  	box-shadow: none;
  	outline: none;
  	color: #000;
  	width: 600px;
  	font-size: 14px;
  	height: 40px;
  }
  
  .center-preview-pv ::v-deep .avatar-uploader-icon {
  	border: 1px solid #E2E3E5;
  	cursor: pointer;
  	border-radius: 6px;
  	color: #000;
  	width: 200px;
  	font-size: 32px;
  	line-height: 60px;
  	text-align: center;
  	height: 60px;
  }
  
  .center-preview-pv .el-form-item.balance ::v-deep .el-input__inner {
  	border: 1px solid #E2E3E5;
  	border-radius: 0;
  	padding: 0 12px;
  	box-shadow: none;
  	outline: none;
  	margin: 0 10px 0 0;
  	color: #000;
  	display: inline-block;
  	width: 490px;
  	font-size: 14px;
  	height: 40px;
  }

	// H5移动端适配
	@media (max-width: 768px) {
		.center-preview {
			width: 100% !important;
			padding: 0 3vw !important;
			margin: 5px auto !important;

			.title {
				font-size: 18px !important;
				line-height: 44px !important;
				margin-bottom: 15px !important;
			}

			// 原有的info区域 - 只显示头像
			.info {
				padding: 20px !important;
				margin: 15px auto !important;
				border-radius: 12px !important;
				display: flex !important;
				justify-content: center !important;
				align-items: center !important;

				// 只显示头像
				> div:nth-child(2), > div:nth-child(3) {
					display: flex !important;
					justify-content: center !important;

					.el-image {
						width: 80px !important;
						height: 80px !important;
						border: 3px solid #3554A4 !important;
					}
				}

				// 隐藏其他复杂信息
				> div:not(:nth-child(2)):not(:nth-child(3)) {
					display: none !important;
				}
			}

			// H5专用个人信息展示
			.mobile-user-info {
				background: #fff !important;
				border-radius: 8px !important;
				padding: 15px 20px !important;
				margin: 15px auto !important;
				box-shadow: 0 2px 8px rgba(0,0,0,0.1) !important;

				.info-item {
					display: flex !important;
					justify-content: space-between !important;
					align-items: center !important;
					padding: 12px 0 !important;
					border-bottom: 1px solid #f0f0f0 !important;

					&:last-of-type {
						border-bottom: none !important;
					}

					.info-label {
						color: #666 !important;
						font-size: 14px !important;
						font-weight: 500 !important;
					}

					.info-value {
						color: #333 !important;
						font-size: 14px !important;
						font-weight: 600 !important;
					}
				}

				// 个人信息操作按钮区域
				.info-actions {
					display: flex !important;
					gap: 12px !important;
					margin-top: 20px !important;
					padding-top: 15px !important;
					border-top: 1px solid #f0f0f0 !important;

					.mobile-btn {
						flex: 1 !important;
						height: 44px !important;
						border-radius: 6px !important;
						font-size: 14px !important;
						font-weight: 500 !important;
						border: none !important;
						cursor: pointer !important;
						transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1) !important;
						display: flex !important;
						align-items: center !important;
						justify-content: center !important;
						gap: 6px !important;

						i {
							font-size: 16px !important;
						}

						&.mobile-btn-primary {
							background: linear-gradient(135deg, #FE6917 0%, #FF8A47 100%) !important;
							color: #fff !important;
							box-shadow: 0 2px 6px rgba(254, 105, 23, 0.25) !important;

							&:hover {
								transform: translateY(-1px) !important;
								box-shadow: 0 4px 10px rgba(254, 105, 23, 0.35) !important;
							}
						}

						&.mobile-btn-cancel {
							background: #f8f9fa !important;
							color: #666 !important;
							border: 1px solid #e9ecef !important;
							box-shadow: 0 1px 3px rgba(0,0,0,0.08) !important;

							&:hover {
								background: #e9ecef !important;
								color: #555 !important;
								transform: translateY(-1px) !important;
								box-shadow: 0 2px 6px rgba(0,0,0,0.12) !important;
							}
						}
					}
				}
			}

			// H5专用功能网格
			.mobile-function-grid {
				display: grid !important;
				grid-template-columns: repeat(4, 1fr) !important;
				gap: 15px !important;
				background: #fff !important;
				padding: 20px !important;
				border-radius: 8px !important;
				margin: 15px auto !important;
				box-shadow: 0 2px 8px rgba(0,0,0,0.1) !important;

				.function-item {
					display: flex !important;
					flex-direction: column !important;
					align-items: center !important;
					justify-content: center !important;
					padding: 15px 8px !important;
					border-radius: 8px !important;
					background: #f8f9fa !important;
					cursor: pointer !important;
					transition: all 0.3s !important;

					&:hover {
						background: #e9ecef !important;
						transform: translateY(-2px) !important;
					}

					i {
						font-size: 24px !important;
						color: #3554A4 !important;
						margin-bottom: 8px !important;
					}

					span {
						font-size: 12px !important;
						color: #666 !important;
						text-align: center !important;
						word-break: break-all !important;
					}
				}
			}

			// 隐藏原有的tabs
			.el-tabs {
				display: none !important;
			}

			// H5专用表单显示区域
			.mobile-form-container {
				background: #fff !important;
				border-radius: 8px !important;
				margin: 15px auto !important;
				box-shadow: 0 2px 8px rgba(0,0,0,0.1) !important;
				overflow: hidden !important;

				.mobile-form-content {
					padding: 0 !important;

					.mobile-form-title {
						background: #3554A4 !important;
						color: #fff !important;
						padding: 15px 20px !important;
						font-size: 16px !important;
						font-weight: 600 !important;
						text-align: center !important;
					}

					.mobile-form {
						padding: 20px !important;

						.el-form-item {
							margin-bottom: 20px !important;

							.el-form-item__label {
								width: 100px !important;
								text-align: left !important;
								padding: 0 0 8px 0 !important;
								font-size: 14px !important;
								font-weight: 500 !important;
								color: #333 !important;
							}

							.el-form-item__content {
								margin-left: 0 !important;
								width: 100% !important;

								.el-input__inner,
								.el-select .el-input__inner {
									height: 44px !important;
									font-size: 16px !important;
									border-radius: 6px !important;
									border: 1px solid #ddd !important;
								}

								.el-select {
									width: 100% !important;
								}
							}

							&.form-buttons {
								margin-top: 30px !important;

								.el-form-item__content {
									margin-left: 0 !important;
									width: 100% !important;
								}

								.button-group {
									display: flex !important;
									flex-direction: column !important;
									align-items: center !important;
									gap: 15px !important;
									width: 100% !important;
									max-width: 320px !important;
									margin: 0 auto !important;

									.mobile-btn {
										display: flex !important;
										align-items: center !important;
										justify-content: center !important;
										gap: 8px !important;
										width: 280px !important;
										height: 48px !important;
										font-size: 16px !important;
										font-weight: 500 !important;
										border-radius: 8px !important;
										border: none !important;
										transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1) !important;
										box-shadow: 0 2px 4px rgba(0,0,0,0.1) !important;
										cursor: pointer !important;
										position: relative !important;
										overflow: hidden !important;

										// 添加波纹效果
										&::before {
											content: '' !important;
											position: absolute !important;
											top: 50% !important;
											left: 50% !important;
											width: 0 !important;
											height: 0 !important;
											border-radius: 50% !important;
											background: rgba(255, 255, 255, 0.25) !important;
											transition: width 0.4s, height 0.4s, top 0.4s, left 0.4s !important;
											transform: translate(-50%, -50%) !important;
											z-index: 0 !important;
										}

										&:active::before {
											width: 300px !important;
											height: 300px !important;
										}

										i {
											font-size: 18px !important;
											transition: transform 0.2s ease !important;
											position: relative !important;
											z-index: 1 !important;
										}

										span {
											position: relative !important;
											z-index: 1 !important;
										}

										&:hover i {
											transform: scale(1.1) rotate(5deg) !important;
										}

										&.mobile-btn-primary {
											background: linear-gradient(135deg, #FE6917 0%, #FF8A47 100%) !important;
											color: #fff !important;
											box-shadow: 0 3px 8px rgba(254, 105, 23, 0.25) !important;

											&:hover {
												transform: translateY(-2px) !important;
												box-shadow: 0 6px 16px rgba(254, 105, 23, 0.35) !important;
												background: linear-gradient(135deg, #FF7B28 0%, #FF9558 100%) !important;
											}

											&:active {
												transform: translateY(-1px) !important;
												box-shadow: 0 3px 10px rgba(254, 105, 23, 0.3) !important;
											}
										}

										&.mobile-btn-secondary {
											background: linear-gradient(135deg, #9E9E9E 0%, #BDBDBD 100%) !important;
											color: #fff !important;
											box-shadow: 0 2px 6px rgba(158, 158, 158, 0.2) !important;

											&:hover {
												transform: translateY(-2px) !important;
												box-shadow: 0 5px 14px rgba(158, 158, 158, 0.3) !important;
												background: linear-gradient(135deg, #ADADAD 0%, #CACACA 100%) !important;
											}

											&:active {
												transform: translateY(-1px) !important;
												box-shadow: 0 2px 8px rgba(158, 158, 158, 0.25) !important;
											}
										}

										&.mobile-btn-cancel {
											background: #f8f9fa !important;
											color: #666 !important;
											border: 1px solid #e9ecef !important;
											box-shadow: 0 1px 3px rgba(0,0,0,0.08) !important;

											&:hover {
												background: #e9ecef !important;
												transform: translateY(-2px) !important;
												box-shadow: 0 3px 8px rgba(0,0,0,0.12) !important;
												color: #555 !important;
												border-color: #dee2e6 !important;
											}

											&:active {
												transform: translateY(-1px) !important;
												box-shadow: 0 1px 4px rgba(0,0,0,0.1) !important;
											}
										}
									}

									.secondary-buttons {
										display: flex !important;
										justify-content: center !important;
										gap: 10px !important;
										width: 280px !important;

										.mobile-btn {
											flex: 1 !important;
											height: 44px !important;
											font-size: 14px !important;

											i {
												font-size: 16px !important;
											}
										}
									}
								}
							}
						}
					}
				}
			}
		}
	}

	@media (max-width: 480px) {
		.center-preview {
			padding: 0 4vw !important;

			.info {
				padding: 15px !important;

				> div:nth-child(2), > div:nth-child(3) .el-image {
					width: 70px !important;
					height: 70px !important;
				}
			}

			.mobile-function-grid {
				grid-template-columns: repeat(3, 1fr) !important;
				gap: 12px !important;
				padding: 15px !important;

				.function-item {
					padding: 12px 6px !important;

					i {
						font-size: 20px !important;
						margin-bottom: 6px !important;
					}

					span {
						font-size: 11px !important;
					}
				}
			}

			.mobile-form-container .mobile-form-content .mobile-form {
				padding: 15px !important;

				.el-form-item .el-form-item__label {
					width: 80px !important;
					font-size: 13px !important;
				}

				// 小屏幕按钮组优化
				.button-group {
					max-width: 280px !important;

					.mobile-btn {
						width: 260px !important;
						height: 40px !important;
						font-size: 13px !important;

						i {
							font-size: 14px !important;
							margin-right: 4px !important;
						}
					}

					.secondary-buttons {
						width: 260px !important;
						gap: 8px !important;

						.mobile-btn {
							height: 36px !important;
							font-size: 12px !important;

							i {
								font-size: 14px !important;
							}
						}
					}
				}
			}
		}
	}

	@media (max-width: 360px) {
		.center-preview {
			.info > div:nth-child(2), > div:nth-child(3) .el-image {
				width: 60px !important;
				height: 60px !important;
			}

			.mobile-function-grid {
				grid-template-columns: repeat(3, 1fr) !important;
				gap: 10px !important;

				.function-item {
					padding: 10px 4px !important;

					i {
						font-size: 18px !important;
					}

					span {
						font-size: 10px !important;
					}
				}
			}

			// 超小屏幕按钮优化
			.mobile-form-container .mobile-form-content .mobile-form .button-group {
				max-width: 240px !important;

				.mobile-btn {
					width: 220px !important;
					height: 38px !important;
					font-size: 12px !important;
					padding: 0 16px !important;

					i {
						font-size: 13px !important;
						margin-right: 3px !important;
					}
				}

				.secondary-buttons {
					width: 220px !important;
					gap: 6px !important;
					margin-top: 12px !important;

					.mobile-btn {
						height: 34px !important;
						font-size: 11px !important;
						padding: 0 12px !important;

						i {
							font-size: 13px !important;
						}
					}
				}
			}
		}
	}
</style>

