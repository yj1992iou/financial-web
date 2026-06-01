<template>
  <el-table-column
    v-if="item.children && item.children.length > 0"
    show-overflow-tooltip
    :key="item.value || item.prop"
    :prop="item.value || item.prop"
    :label="item.name || item.label"
    :fixed="item.fixed"
    :align="item.align || 'center'"
    header-align="center"
    :min-width="parseInt(item.width) + 20 || 150">
    <pro-column column v-for="(itemChild, index) in item.children" :item="itemChild" :key="index"></pro-column>
  </el-table-column>
  <el-table-column
    v-else
    show-overflow-tooltip
    :key="item.value || item.prop"
    :prop="item.value || item.prop"
    :label="item.name || item.label"
    :fixed="item.fixed"
    :align="item.align || 'center'"
    header-align="center"
    :min-width="parseInt(item.width) + 20 || 150">
  </el-table-column>
</template>

<script>
export default {
  name: 'pro-column',
  props: {
    item: {
      type: Object,
      default() {
        return {};
      },
    },
  },
};
</script>

<style lang="scss" scoped>
</style>
