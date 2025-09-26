<template>
	<div>

	<div class="mobile-register-container">
		<el-form class='mobile-register-form' v-if="pageFlag=='register'" ref="registerForm" :model="registerForm" :rules="rules">
			<div v-if="false" :style='{"margin":"0 0 10px 0","color":"rgba(64, 158, 255, 1)","textAlign":"center","width":"100%","lineHeight":"44px","fontSize":"20px","textShadow":"4px 4px 2px rgba(64, 158, 255, .5)"}'>USER / REGISTER</div>
			<div class="mobile-register-title">在线考试管理系统注册</div>
			<el-form-item class="mobile-form-item" v-if="tableName=='yonghu'" prop="yonghuzhanghao">
				<div class="mobile-label" :class="changeRules('yonghuzhanghao')?'required':''">用户账号：</div>
				<el-input v-model="registerForm.yonghuzhanghao" placeholder="请输入用户账号" />
			</el-form-item>
			<el-form-item class="mobile-form-item" v-if="tableName=='yonghu'" prop="mima">
				<div class="mobile-label" :class="changeRules('mima')?'required':''">密码：</div>
				<el-input v-model="registerForm.mima" type="password" placeholder="请输入密码" />
			</el-form-item>
			<el-form-item class="mobile-form-item" v-if="tableName=='yonghu'" prop="mima2">
				<div class="mobile-label" :class="changeRules('mima')?'required':''">确认密码：</div>
				<el-input v-model="registerForm.mima2" type="password" placeholder="请再次输入密码" />
			</el-form-item>
			<el-form-item class="mobile-form-item" v-if="tableName=='yonghu'" prop="yonghuxingming">
				<div class="mobile-label" :class="changeRules('yonghuxingming')?'required':''">用户姓名：</div>
				<el-input v-model="registerForm.yonghuxingming" placeholder="请输入用户姓名" />
			</el-form-item>
			<el-form-item class="mobile-form-item mobile-upload-item" v-if="tableName=='yonghu'" prop="touxiang">
				<div class="mobile-label" :class="changeRules('touxiang')?'required':''">头像：</div>
                <file-upload
					tip="点击上传头像"
					action="file/upload"
					:limit="1"
					:multiple="true"
					:fileUrls="registerForm.touxiang?registerForm.touxiang:''"
					@change="yonghutouxiangUploadChange"
				></file-upload>
			</el-form-item>
			<el-form-item class="mobile-form-item" v-if="tableName=='yonghu'" prop="shoujihao">
				<div class="mobile-label" :class="changeRules('shoujihao')?'required':''">手机号：</div>
				<el-input v-model="registerForm.shoujihao" placeholder="请输入手机号" />
			</el-form-item>
			<el-form-item class="mobile-form-item mobile-select-item" v-if="tableName=='yonghu'" prop="xingbie">
				<div class="mobile-label" :class="changeRules('xingbie')?'required':''">性别：</div>
                <el-select v-model="registerForm.xingbie" placeholder="请选择性别" >
                  <el-option
                      v-for="(item,index) in yonghuxingbieOptions"
                      :key="index"
                      :label="item"
                      :value="item">
                  </el-option>
                </el-select>
			</el-form-item>
			<el-form-item class="mobile-form-item" v-if="tableName=='jiaoshi'" prop="jiaoshizhanghao">
				<div class="mobile-label mobile-teacher-label" :class="changeRules('jiaoshizhanghao')?'required':''">教师账号：</div>
				<el-input v-model="registerForm.jiaoshizhanghao"  placeholder="请输入教师账号" />
			</el-form-item>
			<el-form-item class="mobile-form-item" v-if="tableName=='jiaoshi'" prop="mima">
				<div class="mobile-label mobile-teacher-label" :class="changeRules('mima')?'required':''">密码：</div>
				<el-input v-model="registerForm.mima" type="password" placeholder="请输入密码" />
			</el-form-item>
			<el-form-item class="mobile-form-item" v-if="tableName=='jiaoshi'" prop="mima2">
				<div class="mobile-label mobile-teacher-label" :class="changeRules('mima')?'required':''">确认密码：</div>
				<el-input v-model="registerForm.mima2" type="password" placeholder="请再次输入密码" />
			</el-form-item>
			<el-form-item class="mobile-form-item" v-if="tableName=='jiaoshi'" prop="jiaoshixingming">
				<div class="mobile-label mobile-teacher-label" :class="changeRules('jiaoshixingming')?'required':''">教师姓名：</div>
				<el-input v-model="registerForm.jiaoshixingming"  placeholder="请输入教师姓名" />
			</el-form-item>
			<el-form-item class="mobile-form-item mobile-upload-item" v-if="tableName=='jiaoshi'" prop="zhaopian">
				<div class="mobile-label mobile-teacher-label" :class="changeRules('zhaopian')?'required':''">照片：</div>
                <file-upload
					tip="点击上传照片"
					action="file/upload"
					:limit="1"
					:multiple="true"
					:fileUrls="registerForm.zhaopian?registerForm.zhaopian:''"
					@change="jiaoshizhaopianUploadChange"
				></file-upload>
			</el-form-item>
			<el-form-item class="mobile-form-item" v-if="tableName=='jiaoshi'" prop="nianling">
				<div class="mobile-label mobile-teacher-label" :class="changeRules('nianling')?'required':''">年龄：</div>
				<el-input v-model="registerForm.nianling"  placeholder="请输入年龄" />
			</el-form-item>
			<el-form-item class="mobile-form-item" v-if="tableName=='jiaoshi'" prop="biyeyuanxiao">
				<div class="mobile-label mobile-teacher-label" :class="changeRules('biyeyuanxiao')?'required':''">毕业院校：</div>
				<el-input v-model="registerForm.biyeyuanxiao"  placeholder="请输入毕业院校" />
			</el-form-item>
			<el-form-item class="mobile-form-item" v-if="tableName=='jiaoshi'" prop="zhuanye">
				<div class="mobile-label mobile-teacher-label" :class="changeRules('zhuanye')?'required':''">专业：</div>
				<el-input v-model="registerForm.zhuanye"  placeholder="请输入专业" />
			</el-form-item>
			<el-button class="mobile-register-btn" type="primary" @click="submitForm('registerForm')">注册</el-button>
			<el-button :style='{"border":"0","cursor":"pointer","padding":"0 10px","boxShadow":"0 0 6px rgba(64, 158, 255, .5)","margin":"20px auto 5px","color":"#fff","display":"none","outline":"none","borderRadius":"8px","background":"rgba(64, 158, 255, 1)","width":"90%","fontSize":"16px","height":"44px"}' @click="resetForm('registerForm')">重置</el-button>
			<router-link class="mobile-login-link" to="/login">已有账户登录</router-link>
			<div class="idea1" :style='{"width":"100%","background":"red","display":"none","height":"40px"}'></div>
			<div class="idea2" :style='{"width":"100%","background":"blue","display":"none","height":"40px"}'></div>
		</el-form>
    </div>
  </div>
</div>
</template>

<script>

export default {
    //数据集合
    data() {
		return {
            pageFlag : '',
			tableName: '',
			registerForm: {},
			forgetForm: {},
			rules: {},
			requiredRules: {},
            yonghuxingbieOptions: [],
		}
    },
	mounted() {
		if(this.$route.query.pageFlag=='register'){
			
			this.tableName = this.$route.query.role;
			if(this.tableName=='yonghu'){
				this.registerForm = {
					yonghuzhanghao: '',
					mima: '',
					mima2: '',
					yonghuxingming: '',
					touxiang: '',
					shoujihao: '',
					xingbie: '',
				}
			}
			if(this.tableName=='jiaoshi'){
				this.registerForm = {
					jiaoshizhanghao: '',
					mima: '',
					mima2: '',
					jiaoshixingming: '',
					zhaopian: '',
					nianling: '',
					biyeyuanxiao: '',
					zhuanye: '',
				}
			}
			if ('yonghu' == this.tableName) {
				this.requiredRules.yonghuzhanghao = [{ required: true, message: '请输入用户账号', trigger: 'blur' }]
			}
			if ('yonghu' == this.tableName) {
				this.requiredRules.mima = [{ required: true, message: '请输入密码', trigger: 'blur' }]
			}
			if ('yonghu' == this.tableName) {
				this.requiredRules.yonghuxingming = [{ required: true, message: '请输入用户姓名', trigger: 'blur' }]
			}
		}
	},
    created() {
		this.pageFlag = this.$route.query.pageFlag;
		if(this.$route.query.pageFlag=='register'){
		  if ('yonghu' == this.tableName) {
			this.rules.yonghuzhanghao = [{ required: true, message: '请输入用户账号', trigger: 'blur' }];
		  }
		  if ('yonghu' == this.tableName) {
			this.rules.mima = [{ required: true, message: '请输入密码', trigger: 'blur' }];
		  }
		  if ('yonghu' == this.tableName) {
			this.rules.yonghuxingming = [{ required: true, message: '请输入用户姓名', trigger: 'blur' }];
		  }
		  if ('yonghu' == this.tableName) {
			this.rules.shoujihao = [{ required: true, validator: this.$validate.isMobile, trigger: 'blur' }];
		  }
			this.yonghuxingbieOptions = "男,女".split(',');
		}
    },
    //方法集合
    methods: {
		changeRules(name){
			if(this.requiredRules[name]){
				return true
			}
			return false
		},
      // 获取uuid
      getUUID () {
        return new Date().getTime();
      },
        // 下二随
      yonghutouxiangUploadChange(fileUrls) {
          this.registerForm.touxiang = fileUrls.replace(new RegExp(this.$config.baseUrl,"g"),"");
      },
      jiaoshizhaopianUploadChange(fileUrls) {
          this.registerForm.zhaopian = fileUrls.replace(new RegExp(this.$config.baseUrl,"g"),"");
      },

        // 多级联动参数


      submitForm(formName) {
        this.$refs[formName].validate((valid) => {
          if (valid) {
            var url=this.tableName+"/register";
				if((!this.registerForm.yonghuzhanghao) && `yonghu` == this.tableName){
					this.$message.error(`用户账号不能为空`);
					return
				}
               if(`yonghu` == this.tableName && this.registerForm.mima!=this.registerForm.mima2) {
                this.$message.error(`两次密码输入不一致`);
                return
               }
				if((!this.registerForm.mima) && `yonghu` == this.tableName){
					this.$message.error(`密码不能为空`);
					return
				}
				if((!this.registerForm.yonghuxingming) && `yonghu` == this.tableName){
					this.$message.error(`用户姓名不能为空`);
					return
				}
					if(`yonghu` == this.tableName && this.registerForm.shoujihao &&(!this.$validate.isMobile2(this.registerForm.shoujihao))){
						this.$message.error(`手机号应输入手机格式`);
						return
					}
               if(`jiaoshi` == this.tableName && this.registerForm.mima!=this.registerForm.mima2) {
                this.$message.error(`两次密码输入不一致`);
                return
               }
            this.$http.post(url, this.registerForm).then(res => {
              if (res.data.code === 0) {
                this.$message({
                  message: '注册成功',
                  type: 'success',
                  duration: 1500,
                  onClose: () => {
                    this.$router.push('/login');
                  }
                });
              } else {
                this.$message.error(res.data.msg);
              }
            });
          } else {
            return false;
          }
        });
      },
      resetForm(formName) {
        this.$refs[formName].resetFields();
      }
    }
  }
</script>

<style rel="stylesheet/scss" lang="scss" scoped>
	// H5移动端适配 - 保持原有蓝色风格
	.mobile-register-container {
		min-height: 100vh;
		display: flex;
		align-items: center;
		justify-content: center;
		padding: 4vw;
		background: url('http://codegen.caihongy.cn/20240120/013cd1667f6c4da5b916657b405abeb4.png');
		background-size: 100% 100%;
		background-position: center center;
		background-repeat: no-repeat;
		width: 100%;
		overflow-y: auto;

		.mobile-register-form {
			padding: 40px 20px;
			box-shadow: 0 4px 20px rgba(0,0,0,0.1);
			margin: 0 auto;
			flex-direction: column;
			display: flex;
			justify-content: center;
			overflow: auto;
			border-radius: 10px;
			background: url('http://codegen.caihongy.cn/20240119/df513d605d3540b9a5097d15fe61b7f0.png');
			background-size: cover;
			background-repeat: no-repeat;
			max-width: 450px;
			width: 100%;
			min-height: 600px;

			.mobile-register-title {
				margin: 0 0 20px 0;
				color: #fff;
				text-align: center;
				width: 100%;
				line-height: 44px;
				font-size: 32px;
				text-shadow: none;
			}

			.mobile-form-item {
				width: 90%;
				padding: 0;
				margin: 0 auto 20px;
				height: auto;

				::v-deep .el-form-item__content {
					display: flex;
					flex-direction: column;
				}
			}

			.mobile-select-item {
				width: 90%;
				padding: 0;
				margin: 0 auto 20px;
				height: auto;

				::v-deep .el-form-item__content {
					display: flex;
					flex-direction: column;
				}
			}

			.mobile-upload-item {
				width: 90%;
				padding: 0;
				margin: 0 auto 20px;
				height: auto;

				::v-deep .el-form-item__content {
					display: flex;
					flex-direction: column;
				}
			}

			.mobile-label {
				width: 100%;
				line-height: 1.5;
				font-size: 14px;
				color: #fff;
				margin-bottom: 8px;

				&.mobile-teacher-label {
					color: #fff;
				}
			}

			// Element UI 输入框样式覆盖 - 保持原有风格
			::v-deep .el-input {
				width: 100%;

				.el-input__inner {
					// border: 2px solid #FE6917;
					border-radius: 8px;
					padding: 15px;
					box-shadow: none;
					outline: none;
					color: #000;
					width: 100%;
					font-size: 16px;
					height: 50px;
				}
			}

			// Select 下拉框样式
			.mobile-select-item {
				::v-deep .el-select {
					width: 100%;

					.el-input__inner {
						// border: 2px solid #FE6917;
						border-radius: 8px;
						padding: 15px;
						box-shadow: none;
						outline: none;
						color: #000;
						width: 100%;
						font-size: 16px;
						height: 50px;
					}
				}
			}

			// 文件上传组件样式优化 - 保持原有风格
			.mobile-upload-item {
				::v-deep .el-upload {
					width: 100%;

					&--picture-card {
						background: transparent;
						border: 0;
						border-radius: 0;
						width: auto;
						height: auto;
						line-height: initial;
						vertical-align: middle;
					}

					.upload {
						.upload-img {
							border: 2px solid #FE6917;
							cursor: pointer;
							border-radius: 8px;
							color: #FE6917;
							background: #fff;
							font-weight: bold;
							width: 120px;
							font-size: 24px;
							line-height: 45px;
							text-align: center;
							height: 45px;
							min-height: 44px;
						}
					}

					.el-icon-plus {
						// border: 2px solid #FE6917;
						cursor: pointer;
						border-radius: 8px;
						color: #FE6917;
						background: #fff;
						font-weight: bold;
						width: 120px;
						font-size: 24px;
						line-height: 45px;
						text-align: center;
						height: 45px;
						// min-height: 44px;
					}
				}

				::v-deep .el-upload-list {
					.el-upload-list__item {
						border: 2px solid #FE6917;
						cursor: pointer;
						border-radius: 8px;
						color: #FE6917;
						background: #fff;
						font-weight: bold;
						width: 120px;
						font-size: 24px;
						line-height: 45px;
						text-align: center;
						height: 45px;
						min-height: 44px;
					}
				}
			}

			// 注册按钮样式 - 保持原有风格
			.mobile-register-btn {
				border: 0;
				cursor: pointer;
				padding: 0 10px;
				box-shadow: none;
				margin: 20px auto 5px;
				color: #fff;
				display: block;
				outline: none;
				border-radius: 8px;
				background: #FE6917;
				width: 90%;
				font-size: 18px;
				height: 50px;
				font-weight: 600;
			}

			// 登录链接样式 - 保持原有风格
			.mobile-login-link {
				cursor: pointer;
				padding: 0;
				color: #fff;
				text-align: center;
				display: inline-block;
				line-height: 2;
				font-size: 14px;
				text-decoration: none;
				min-height: 44px;
				align-items: center;
				justify-content: center;
			}
		}
	}

	// 必填字段标识 - 保持原有样式
	.required {
		position: relative;

		&::after {
			color: red;
			left: -10px;
			position: absolute;
			content: "*";
		}
	}

	// H5移动端尺寸适配
	@media (max-width: 768px) {
		.mobile-register-container {
			padding: 10px;

			.mobile-register-form {
				padding: 30px 15px;
				margin: 0 10px;
				max-width: 100%;
				min-height: 500px;

				.mobile-register-title {
					font-size: 28px;
					line-height: 1.3;
					margin-bottom: 15px;
				}

				.mobile-form-item,
				.mobile-select-item,
				.mobile-upload-item {
					margin-bottom: 15px;
				}

				::v-deep .el-input .el-input__inner {
					height: 45px;
					font-size: 16px;
					padding: 12px;
				}

				.mobile-select-item ::v-deep .el-select .el-input__inner {
					height: 45px;
					font-size: 16px;
					padding: 12px;
				}

				.mobile-upload-item {
					::v-deep .upload .upload-img,
					::v-deep .el-upload-list .el-upload-list__item,
					::v-deep .el-upload .el-icon-plus {
						width: 100px;
						height: 40px;
						line-height: 40px;
						font-size: 20px;
					}
				}

				.mobile-register-btn {
					height: 45px;
					font-size: 16px;
				}

				.mobile-label {
					font-size: 14px;
				}
			}
		}
	}

	@media (max-width: 480px) {
		.mobile-register-container {
			padding: 5px;

			.mobile-register-form {
				padding: 20px 10px;
				min-height: 400px;

				.mobile-register-title {
					font-size: 24px;
					line-height: 1.3;
					margin-bottom: 15px;
				}

				.mobile-form-item,
				.mobile-select-item,
				.mobile-upload-item {
					margin-bottom: 12px;
				}

				::v-deep .el-input .el-input__inner {
					height: 42px;
					font-size: 15px;
					padding: 10px;
				}

				.mobile-select-item ::v-deep .el-select .el-input__inner {
					height: 42px;
					font-size: 15px;
					padding: 10px;
				}
			}
		}
	}

</style>
</style>
