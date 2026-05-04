<template>
  <div class="sihuotixunlian">
    <h1>AILife & Death Training</h1>
    <h2>Practice Go problems with AI-assisted analysis</h2>
    <h3>Customize your training time, attemps, and difficulty</h3>
  </div>
   <div>
    <el-radio-group v-model="radio2">
      <el-radio :label="1">Life & Death</el-radio>
      <el-radio :label="2">Opening</el-radio>
      <el-radio :label="3">Midgame</el-radio>
      <el-radio :label="4">Endgame</el-radio>
      <el-radio :label="5">Misc/Other</el-radio>
      </el-radio-group>
    </div>
    
    <div>
    <div style="margin-bottom: 15px">
      布局方向:
      <el-radio v-model="direction" label="horizontal">Horizontal Layout</el-radio>
      <el-radio v-model="direction" label="vertical">Vertical Layout</el-radio>
    </div>
    <el-space
      fill
      wrap
      :fillRatio="fillRatio"
      :direction="direction"
      style=" width: 100%"
    >
      <el-card class="box-card">
        <template #header>
          <div class="card-header">
            <span>My Problem Sets </span>
          </div>
        </template>
        <div class="text item">
          {{ 'Supports manual editing, single and batch SGF import, and OCR-based recognition' }}
        </div>
        <div class="text item">
          {{ 'My Problems ' }}
        </div>
      </el-card>
      <el-card class="box-card">
        <template #header>
          <div class="card-header">
            <span>Life & Death Problems</span>
          </div>
        </template>
        <div class="text item">
          {{ 'Beginner ' }}
        </div>
        <div class="text item">
          {{ 'Intermediate ' }}
        </div>
        <div class="text item">
          {{ 'Advanced' }}
        </div>
      </el-card>
      <el-card class="box-card">
        <template #header>
          <div class="card-header">
            <span>Go Training Levels</span>
          </div>
        </template>
        <div class="text item">
          {{ 'Beginner ' }}
        </div>
        <div class="text item">
          {{ 'Intermediate' }}
        </div>
        <div class="text item">
          {{ 'Advanced ' }}
        </div>
        <div class="text item">
          {{ 'Expert ' }}
        </div>
      </el-card>
    </el-space>
  </div>
</template>

<script>
  export default {
    data() {
      return {
        radio2: 2,
        direction: 'horizontal', fillRatio: 20
      }
    },
  }
</script>
