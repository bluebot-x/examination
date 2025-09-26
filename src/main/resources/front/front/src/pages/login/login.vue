<template>
<div>
	<div class="mobile-login-container">
		<el-form ref="loginForm" :model="loginForm" class="mobile-login-form" :rules="rules">
			<div v-if="false" :style='{"margin":"0 0 10px 0","color":"rgba(64, 158, 255, 1)","textAlign":"center","width":"100%","lineHeight":"44px","fontSize":"20px","textShadow":"4px 4px 2px rgba(64, 158, 255, .5)"}'>USER / LOGIN</div>
			<div class="mobile-title">在线考试管理系统登录</div>
			<el-form-item v-if="loginType==1" class="mobile-form-item" prop="username">
				<div class="mobile-label">账号：</div>
				<input class="mobile-input" v-model="loginForm.username" placeholder="请输入账户">
			</el-form-item>
			<el-form-item v-if="loginType==1" class="mobile-form-item" prop="password">
				<div class="mobile-label">密码：</div>
				<input class="mobile-input" v-model="loginForm.password" placeholder="请输入密码" type="password">
			</el-form-item>

			<el-form-item class="mobile-select-item" v-if="roles.length>1">
			  <el-select v-model="loginForm.tableName" placeholder="请选择角色" @change="selectChange">
				<el-option v-for="item,index in roles" :key="index" :label="item.roleName" :value="item.tableName" />
			  </el-select>
			</el-form-item>


			<el-form-item class="mobile-btn-item">
				<el-button v-if="loginType==1" class="mobile-login-btn" @click="submitForm('loginForm')">登录</el-button>
				<el-button v-if="loginType==1" :style='{"border":"0","cursor":"pointer","padding":"0 24px","margin":"0 5px","outline":"none","color":"#fff","borderRadius":"4px","background":"rgba(64, 158, 255, 1)","display":"none","width":"auto","fontSize":"14px","height":"44px"}' @click="resetForm('loginForm')">重置</el-button>
			</el-form-item>
			<div class="mobile-register-links">
			<router-link class="mobile-register-link" :to="{path: '/register', query: {role: item.tableName,pageFlag:'register'}}" v-if="item.hasFrontRegister=='是'" v-for="(item, index) in roles" :key="index">注册{{item.roleName.replace('注册','')}}</router-link>
			</div>
			<div class="idea1" :style='{"width":"100%","background":"red","display":"none","height":"40px"}'></div>
			<div class="idea2" :style='{"width":"100%","background":"blue","display":"none","height":"40px"}'></div>
		</el-form>
    </div>
</div>
</template>

<script>
import menu from '@/config/menu'
export default {
	//数据集合
	data() {
		return {
            baseUrl: this.$config.baseUrl,
            loginType: 1,
			roleMenus: [],
			loginForm: {
				username: '',
				password: '',
				tableName: '',
				code: '',
			},
			role: '',
            roles: [],
			rules: {
				username: [
					{ required: true, message: '请输入账户', trigger: 'blur' }
				],
				password: [
					{ required: true, message: '请输入密码', trigger: 'blur' }
				]
			},
			codes: [{
				num: 1,
				color: '#000',
				rotate: '10deg',
				size: '16px'
			}, {
				num: 2,
				color: '#000',
				rotate: '10deg',
				size: '16px'
			}, {
				num: 3,
				color: '#000',
				rotate: '10deg',
				size: '16px'
			}, {
				num: 4,
				color: '#000',
				rotate: '10deg',
				size: '16px'
			}],
			flag: false,
			verifyCheck2: false,
		}
	},
  components: {
  },
	created() {
		this.roleMenus = menu.list()
		for(let item in this.roleMenus) {
		    if(this.roleMenus[item].hasFrontLogin=='是') {
		        this.roles.push(this.roleMenus[item]);
		    }
		}
		
	},
	mounted() {
	},
    //方法集合
    methods: {
		randomString() {
			var len = 4;
			var chars = [
			  'a', 'b', 'c', 'd', 'e', 'f', 'g', 'h', 'i', 'j', 'k',
			  'l', 'm', 'n', 'o', 'p', 'q', 'r', 's', 't', 'u', 'v',
			  'w', 'x', 'y', 'z', 'A', 'B', 'C', 'D', 'E', 'F', 'G',
			  'H', 'I', 'J', 'K', 'L', 'M', 'N', 'O', 'P', 'Q', 'R',
			  'S', 'T', 'U', 'V', 'W', 'X', 'Y', 'Z', '0', '1', '2',
			  '3', '4', '5', '6', '7', '8', '9'
			]
			var colors = ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9', 'a', 'b', 'c', 'd', 'e', 'f']
			var sizes = ['14', '15', '16', '17', '18']
			
			var output = []
			for (var i = 0; i < len; i++) {
			  // 随机验证码
			  var key = Math.floor(Math.random() * chars.length)
			  this.codes[i].num = chars[key]
			  // 随机验证码颜色
			  var code = '#'
			  for (var j = 0; j < 6; j++) {
			    var key = Math.floor(Math.random() * colors.length)
			    code += colors[key]
			  }
			  this.codes[i].color = code
			  // 随机验证码方向
			  var rotate = Math.floor(Math.random() * 45)
			  var plus = Math.floor(Math.random() * 2)
			  if (plus == 1) rotate = '-' + rotate
			  this.codes[i].rotate = 'rotate(' + rotate + 'deg)'
			  // 随机验证码字体大小
			  var size = Math.floor(Math.random() * sizes.length)
			  this.codes[i].size = sizes[size] + 'px'
			}
		},
	  selectChange(e){
		  this.role = e
	  },
      submitForm(formName) {
        if (this.roles.length!=1) {
            if (!this.role) {
                this.$message.error("请选择登录用户类型");
                return false;
            }
        } else {
            this.role = this.roles[0].roleName;
            this.loginForm.tableName = this.roles[0].tableName;
        }

		this.loginPost(formName)
      },
      resetForm(formName) {
        this.$refs[formName].resetFields();
      },
	  loginPost(formName) {
		this.$refs[formName].validate((valid) => {
		  if (valid) {
		    this.$http.get(`${this.loginForm.tableName}/login`, {params: this.loginForm}).then(res => {
		      if (res.data.code === 0) {
		        localStorage.setItem('frontToken', res.data.token);
		        localStorage.setItem('UserTableName', this.loginForm.tableName);
		        localStorage.setItem('username', this.loginForm.username);
		        localStorage.setItem('adminName', this.loginForm.username);
		        localStorage.setItem('frontSessionTable', this.loginForm.tableName);
		        localStorage.setItem('frontRole', this.role);
		        localStorage.setItem('keyPath', 0);
		        this.$router.push('/index/examPaper');
		        this.$message({
		          message: '登录成功',
		          type: 'success',
		          duration: 1500,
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
    }
  }
</script>

<style rel="stylesheet/scss" lang="scss" scoped>
	// H5移动端适配 - 保持原有橙色风格
	.mobile-login-container {
		min-height: 100vh;
		display: flex;
		align-items: center;
		justify-content: center;
		padding: 4vw;
		background: url('http://codegen.caihongy.cn/20240120/3318cc48d6924b90b147f2fd813c5e94.png');
		background-size: 100% 100%;
		background-position: center center;
		background-repeat: no-repeat;
		width: 100%;

		.mobile-login-form {
			padding: 40px 20px;
			box-shadow: 0 4px 20px rgba(0,0,0,0.1);
			margin: 0 auto;
			align-items: center;
			flex-direction: column;
			display: flex;
			justify-content: center;
			border-radius: 10px;
			background: url('http://codegen.caihongy.cn/20240119/df513d605d3540b9a5097d15fe61b7f0.png');
			background-size: 280% 100%;
			background-repeat: no-repeat;
			max-width: 400px;
			width: 100%;
			min-height: 500px;

			.mobile-title {
				margin: 0 auto 60px;
				color: #fff;
				text-align: center;
				width: 80%;
				line-height: 44px;
				font-size: 32px;
				text-shadow: none;
				order: 1;
			}

			.mobile-form-item,
			.mobile-select-item {
				width: 90%;
				margin: 0 auto 30px;
				order: 2;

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
			}

			.mobile-input {
				border: 2px solid #FE6917;
				padding: 0 15px;
				box-shadow: none;
				outline: 0;
				color: #000;
				outline-offset: 0;
				border-radius: 8px;
				width: 100%;
				font-size: 16px;
				height: 50px;

				&::placeholder {
					color: #999;
					font-size: 14px;
				}
			}

			// Element UI 组件样式覆盖 - 保持原有风格
			::v-deep .el-select {
				width: 100%;

				.el-input__inner {
					border: 2px solid #FE6917;
					border-radius: 8px;
					padding: 15px;
					box-shadow: none;
					margin: 0;
					color: #000;
					width: 100%;
					font-size: 16px;
					height: 50px;
				}
			}

			.mobile-btn-item {
				width: 90%;
				margin: 20px auto 30px;
				order: 4;

				::v-deep .el-form-item__content {
					display: flex;
					justify-content: center;
				}
			}

			.mobile-login-btn {
				border: 0;
				cursor: pointer;
				padding: 0 24px;
				margin: 0;
				outline: none;
				color: #fff;
				border-radius: 8px;
				background: #FE6917;
				width: 100%;
				font-size: 18px;
				height: 50px;
				font-weight: 600;
			}

			.mobile-register-links {
				width: 90%;
				padding: 0;
				margin: 0 auto;
				order: 5;
				text-align: center;

				.mobile-register-link {
					cursor: pointer;
					border: 1px solid #fff;
					margin: 0 5px;
					color: #fff;
					border-radius: 6px;
					text-align: center;
					background: rgba(255,255,255,0.1);
					display: inline-block;
					padding: 8px 15px;
					font-size: 12px;
					text-decoration: none;
					line-height: 1;
					min-height: 44px;
					align-items: center;
					justify-content: center;
				}
			}
		}
	}

	// H5移动端尺寸适配
	@media (max-width: 768px) {
		.mobile-login-container {
			padding: 10px;

			.mobile-login-form {
				padding: 30px 15px;
				margin: 0 10px;
				max-width: 100%;
				min-height: 400px;

				.mobile-title {
					font-size: 28px;
					margin-bottom: 30px;
					line-height: 1.3;
				}

				.mobile-form-item,
				.mobile-select-item {
					margin-bottom: 20px;
				}

				.mobile-input {
					height: 45px;
					font-size: 16px;
					padding: 12px;
				}

				::v-deep .el-select .el-input__inner {
					height: 45px;
					font-size: 16px;
					padding: 12px;
				}

				.mobile-login-btn {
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
		.mobile-login-container {
			.mobile-login-form {
				padding: 20px 10px;

				.mobile-title {
					font-size: 24px;
					line-height: 1.3;
					margin-bottom: 30px;
				}
			}
		}
	}

</style>

</style>
