<template #dropdown>
    <el-dropdown-menu>
        <el-dropdown-item>Assignment Templates</el-dropdown-item>
        <el-dropdown-item>Assignment List</el-dropdown-item>
        <el-dropdown-item>Assignment Statistics</el-dropdown-item>
    </el-dropdown-menu>
</template>
<script>
  export default {
    methods: {
      handleClick() {
        alert('button click')
      },
    },
  }
</script>
<style>
  .el-dropdown-link {
    cursor: pointer;
    color: #409eff;
  }
    .el-dropdown {
      vertical-align: top;
    }
    .el-dropdown + .el-dropdown {
      margin-left: 15px;
    }
</style>
