<template>
<div>
	<div class="container" :style='{"minHeight":"100vh","alignItems":"center","background":"url(http://codegen.caihongy.cn/20240120/3318cc48d6924b90b147f2fd813c5e94.png)","display":"flex","width":"100%","backgroundSize":"100% 100%","backgroundPosition":"center center","backgroundRepeat":"no-repeat","justifyContent":"center"}'>
		<el-form ref="loginForm" :model="loginForm" class="login-form" :rules="rules">
			<div v-if="false" :style='{"margin":"0 0 10px 0","color":"rgba(64, 158, 255, 1)","textAlign":"center","width":"100%","lineHeight":"44px","fontSize":"20px","textShadow":"4px 4px 2px rgba(64, 158, 255, .5)"}'>USER / LOGIN</div>
			<div v-if="true" :style='{"margin":"0 auto 60px","color":"#fff","textAlign":"center","width":"80%","lineHeight":"44px","fontSize":"32px","textShadow":"none","order":"1"}'>在线考试管理系统登录</div>
			<el-form-item v-if="loginType==1" class="list-item" :style='{"width":"90%","margin":"0 auto 30px","order":"2"}' prop="username">
				<div v-if="true" :style='{"width":"100%","lineHeight":"1.5","fontSize":"14px","color":"#fff","marginBottom":"8px"}'>账号：</div>
				<input :style='{"border":"2px solid #FE6917","padding":"0 15px","boxShadow":"none","outline":"0","color":"#000","outlineOffset":"0","borderRadius":"8px","width":"100%","fontSize":"16px","height":"50px"}' v-model="loginForm.username" placeholder="请输入账户">
			</el-form-item>
			<el-form-item v-if="loginType==1" class="list-item" :style='{"width":"90%","margin":"0 auto 30px","order":"2"}' prop="password">
				<div v-if="true" :style='{"width":"100%","lineHeight":"1.5","fontSize":"14px","color":"#fff","marginBottom":"8px"}'>密码：</div>
				<input :style='{"border":"2px solid #FE6917","padding":"0 15px","boxShadow":"none","outline":"0","color":"#000","outlineOffset":"0","borderRadius":"8px","width":"100%","fontSize":"16px","height":"50px"}' v-model="loginForm.password" placeholder="请输入密码" type="password">
			</el-form-item>

			<el-form-item class="list-type select" :style='{"width":"90%","margin":"0 auto 30px","order":"2"}' v-if="roles.length>1">
			  <el-select v-model="loginForm.tableName" placeholder="请选择角色" @change="selectChange">
				<el-option v-for="item,index in roles" :key="index" :label="item.roleName" :value="item.tableName" />
			  </el-select>
			</el-form-item>


			<el-form-item class="list-btn" :style='{"width":"90%","margin":"20px auto 30px","order":"4"}'>
				<el-button v-if="loginType==1" :style='{"border":"0","cursor":"pointer","padding":"0 24px","margin":"0","outline":"none","color":"#fff","borderRadius":"8px","background":"#FE6917","width":"100%","fontSize":"18px","height":"50px"}' @click="submitForm('loginForm')">登录</el-button>
				<el-button v-if="loginType==1" :style='{"border":"0","cursor":"pointer","padding":"0 24px","margin":"0 5px","outline":"none","color":"#fff","borderRadius":"4px","background":"rgba(64, 158, 255, 1)","display":"none","width":"auto","fontSize":"14px","height":"44px"}' @click="resetForm('loginForm')">重置</el-button>
			</el-form-item>
			<div :style='{"width":"90%","padding":"0","margin":"0 auto","order":"5","textAlign":"center"}'>
			<router-link :style='{"cursor":"pointer","border":"1px solid #fff","margin":"0 5px","color":"#fff","borderRadius":"6px","textAlign":"center","background":"rgba(255,255,255,0.1)","display":"inline-block","padding":"8px 15px","fontSize":"12px","textDecoration":"none","lineHeight":"1"}' :to="{path: '/register', query: {role: item.tableName,pageFlag:'register'}}" v-if="item.hasFrontRegister=='是'" v-for="(item, index) in roles" :key="index">注册{{item.roleName.replace('注册','')}}</router-link>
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
	.container {
		position: relative;
		background: url(http://codegen.caihongy.cn/20240120/3318cc48d6924b90b147f2fd813c5e94.png);
		padding: 20px;

		.login-form {
			padding: 40px 20px;
			box-shadow: 0 4px 20px rgba(0,0,0,0.1);
			margin: 0 auto;
			align-items: center;
			flex-direction: column;
			display: flex;
			justify-content: center;
			border-radius: 10px;
			background: url(http://codegen.caihongy.cn/20240119/df513d605d3540b9a5097d15fe61b7f0.png);
			background-size: cover;
			background-repeat: no-repeat;
			max-width: 400px;
			width: 100%;
			min-height: 500px;
		}

		.el-form-item {
		  & /deep/ .el-form-item__content {
		    width: 100%;
		  }
		}

		.list-item /deep/ .el-form-item__content {
			display: flex;
			flex-direction: column;
		}

		.list-code /deep/ .el-form-item__content {
			display: flex;
			flex-direction: column;
		}

		.list-type /deep/ .el-form-item__content {
			display: flex;
		}

		.list-btn /deep/ .el-form-item__content {
			display: flex;
			justify-content: center;
		}

		.list-item {
			input {
				border: 2px solid #FE6917;
				border-radius: 8px;
				padding: 15px;
				box-shadow: none;
				outline: 0;
				color: #000;
				width: 100%;
				font-size: 16px;
				outline-offset: 0;
				height: 50px;
				margin-top: 8px;

				&::placeholder {
					color: #999;
					font-size: 14px;
				}
			}

			div {
				margin-bottom: 5px !important;
				width: 100% !important;
				line-height: 1.4 !important;
				font-size: 14px !important;
				font-weight: 500;
			}
		}

		.list-item /deep/ .el-input .el-input__inner {
			border: 2px solid #FE6917;
			border-radius: 8px;
			padding: 15px;
			box-shadow: none;
			outline: 0;
			color: #000;
			width: 100%;
			font-size: 16px;
			outline-offset: 0;
			height: 50px;
		}

		.list-code /deep/ .el-input .el-input__inner {
			border: 2px solid #FE6917;
			border-radius: 8px;
			padding: 15px;
			outline: none;
			margin: 0;
			color: #000;
			display: block;
			width: 100%;
			font-size: 16px;
			height: 50px;
		}

		// select
		.list-type.select .el-select /deep/ .el-input__inner {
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

		.list-btn {
			.el-button {
				margin: 0 !important;
				width: 100% !important;
				border-radius: 8px !important;
				height: 50px !important;
				font-size: 18px !important;
				font-weight: 600 !important;
			}
		}
	}

	// 移动端适配
	@media (max-width: 768px) {
		.container {
			padding: 10px;

			.login-form {
				padding: 30px 15px;
				margin: 0 10px;
				max-width: 100%;
				min-height: 400px;
			}

			.list-item {
				margin-bottom: 20px !important;

				input, /deep/ .el-input .el-input__inner {
					height: 45px;
					font-size: 16px;
					padding: 12px;
				}

				div {
					font-size: 14px !important;
				}
			}

			.list-type.select .el-select /deep/ .el-input__inner {
				height: 45px;
				font-size: 16px;
				padding: 12px;
			}

			.list-btn .el-button {
				height: 45px !important;
				font-size: 16px !important;
			}
		}
	}

	@media (max-width: 480px) {
		.container {
			.login-form {
				padding: 20px 10px;
			}

			div[style*="fontSize:32px"] {
				font-size: 24px !important;
				line-height: 1.3 !important;
				margin-bottom: 30px !important;
			}
		}
	}

</style>
