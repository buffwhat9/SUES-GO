<template>
  <div class="sihuo">
    <router-link to="/sihuo/sihuotixunlian" class="nav-sihuolink">AI Life & Death Training</router-link>    
    <router-link to="/sihuo/zhuantixunlian" class="nav-sihuolink">Focused Training</router-link>
    <router-link to="/sihuo/wodechuotiben" class="nav-sihuolink">My Error Log</router-link>
    <router-link to="/sihuo/wodeshouchangjia" class="nav-sihuolink">My Favorites</router-link>
    <router-link to="/sihuo/shihuotishoushuo" class="nav-sihuolink">Life & Death Search</router-link>
    <el-dropdown split-button type="primary" @click="handleClick">
      My Assignmnts
      <template #dropdown>
        <el-dropdown-menu>
          <el-dropdown-item @click="handleModle">Assignment Templates</el-dropdown-item>
          <el-dropdown-item @click="handleList">Assignment List</el-dropdown-item>
          <el-dropdown-item @click="handleStatics">Assignment Statistics</el-dropdown-item>
        </el-dropdown-menu>
      </template>
    </el-dropdown>
    <el-dropdown split-button type="primary">
      My Statistics
      <template #dropdown>
        <el-dropdown-menu>
          <el-dropdown-item @click="handleZhuoTiTongJi">Practice Statistics</el-dropdown-item>
          <el-dropdown-item @click="handleYueDuTongJi">Monthly Statistics</el-dropdown-item>
          <el-dropdown-item @click="handleChuoTiBenTongJi">Problem Log Statistics</el-dropdown-item>
          <el-dropdown-item @click="handleZhuoTiLiShi">Practice History</el-dropdown-item>
        </el-dropdown-menu>
      </template>
    </el-dropdown>
    <el-dropdown split-button type="primary">
      Ranking
      <template #dropdown>
        <el-dropdown-menu>
          <el-dropdown-item @click="handleZhuiXingPHB">Latest Rankings</el-dropdown-item>
          <el-dropdown-item @click="handleLiShiPHB">All Time Rankings</el-dropdown-item>
        </el-dropdown-menu>
      </template>
    </el-dropdown>
  </div>
  <hr/>
  <router-view></router-view>
</template>

<script>
  export default {
    methods: {
      handleClick() {
        alert('please click the arrow')
      },
      handleModle() {
        this.$router.push({
            name: 'zhuoyemoban'
        })
      },
      handleList() {
        this.$router.push({
            name: 'zhuoyeliebiao'
        })
      },
      handleStatics() {
        this.$router.push({
            name: 'zhuoyetongji'
        })
      },
      handleZhuoTiTongJi() {
        this.$router.push({
            name: 'zhuotitongji'
        })
      },
      handleYueDuTongJi() {
        this.$router.push({
            name: 'yuedutongji'
        })
      },
      handleChuoTiBenTongJi() {
        this.$router.push({
            name: 'chuotibentongji'
        })
      },
      handleZhuoTiLiShi() {
        this.$router.push({
            name: 'zhuotilishi'
        })
        },
      handleZhuiXingPHB() {
        this.$router.push({
            name: 'zhuixingPHB'
        })
        },
      handleLiShiPHB() {
        this.$router.push({
            name: 'lishiPHB'
        })
      }
    }
  }
</script>

<style>
    .nav-sihuolink {
      margin-right: 10px; /* 设置相互间的横向距离 */
    }
  .el-dropdown-link {
    cursor: pointer;
    color: #409eff;
  }
    .el-dropdown {
      vertical-align: top;
    }
    .el-dropdown {
      margin-left: 15px;
    }
</style>

