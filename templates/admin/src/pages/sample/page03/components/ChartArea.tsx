import {
  Col,
  CommonChart,
  Row,
  type EChartsOption,
} from "@kosme/common/components";

export default function ChartArea() {
  const chartOption1: EChartsOption = {
    series: [
      {
        barMaxWidth: 48,
        data: [77596, 76021, 71968],
        name: "직접대출 업체수",
        type: "bar",
      },
    ],
    xAxis: {
      data: ["2024.08", "2025.08", "2026.08"],
    },
  };

  const chartOption2: EChartsOption = {
    series: [
      {
        data: [109703, 108194, 98900],
        type: "line",
      },
      {
        barMaxWidth: 48,
        data: [77596, 76021, 71968],
        type: "bar",
      },
    ],
    xAxis: {
      data: ["2024.08", "2025.08", "2026.08"],
    },
  };

  const chartOption3: EChartsOption = {
    series: [
      {
        barMaxWidth: 48,
        data: [16384465, 16189180, 16035726],
        name: "직접대출 직대잔액",
        type: "bar",
        itemStyle: {
          color: "orange",
        },
      },
    ],
    xAxis: {
      data: ["2024.08", "2025.08", "2026.08"],
    },
  };

  return (
    <Row gutter={[16, 16]}>
      <Col span={8}>
        <CommonChart
          type="bar"
          height={320}
          loading={false}
          option={chartOption1}
        />
      </Col>
      <Col span={8}>
        <CommonChart
          type="line"
          height={320}
          loading={false}
          option={chartOption2}
        />
      </Col>
      <Col span={8}>
        <CommonChart
          type="bar"
          height={320}
          loading={false}
          option={chartOption3}
        />
      </Col>
    </Row>
  );
}
