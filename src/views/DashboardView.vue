<script setup lang="ts">
import { Card, Row, Col, Statistic } from 'ant-design-vue'
import { formatCurrency } from '@/lib/format'
import { compound } from '@/lib/calculations/compound'

const demoResult = compound({
  principal: 100000,
  rate: 0.08,
  periodsPerYear: 12,
  years: 10,
})

function formatStatisticValue({ value }: { value: number | string }) {
  return formatCurrency(Number(value))
}
</script>

<template>
  <div class="space-y-6">
    <h1 class="text-2xl font-semibold text-navy">仪表盘</h1>
    <p class="text-slate-600">
      长期主义 · 经济护城河 · 安全边际 · 不间断复利
    </p>

    <Row :gutter="[24, 24]">
      <Col :xs="24" :md="12" :lg="8">
        <Card title="复利示例" class="shadow-sm">
          <p class="text-slate-600 mb-4">
            本金 ¥10万，年化 8%，按月复利，10 年后：
          </p>
          <Statistic
            title="终值"
            :value="demoResult.finalAmount"
            :formatter="formatStatisticValue"
          />
          <Statistic
            title="累计收益"
            :value="demoResult.totalInterest"
            :formatter="formatStatisticValue"
            class="mt-4"
          />
        </Card>
      </Col>
      <Col :xs="24" :md="12" :lg="8">
        <Card title="内在价值" class="shadow-sm">
          <p class="text-slate-600">
            聚焦内在价值增长，而非短期波动。
          </p>
          <div class="mt-4 text-forest font-medium">
            图表占位 - 待接入 ECharts
          </div>
        </Card>
      </Col>
      <Col :xs="24" :md="12" :lg="8">
        <Card title="护城河指标" class="shadow-sm">
          <p class="text-slate-600 mb-2">优先关注：</p>
          <ul class="list-disc list-inside text-slate-600 space-y-1">
            <li>ROE（净资产收益率）</li>
            <li>FCF（自由现金流）</li>
            <li>毛利率稳定性</li>
          </ul>
        </Card>
      </Col>
    </Row>
  </div>
</template>
