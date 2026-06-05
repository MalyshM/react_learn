import { useCallback, useMemo, useState } from "react";
import {
  Alert,
  Badge,
  Button,
  Card,
  Checkbox,
  DatePicker,
  Flex,
  Input,
  List,
  Modal,
  Progress,
  Radio,
  Select,
  Spin,
  Space,
  Slider,
  Switch,
  Table,
  Tabs,
  Typography,
} from "antd";
type CheckboxValueType = string | number;

import type { Dayjs } from "dayjs";
import type { TableColumnsType } from "antd";

const { Title } = Typography;

type SelectOption = { value: string; label: string };

type DemoRow = {
  key: string;
  name: string;
  age: number;
  status: "active" | "paused";
};

const selectOptions: SelectOption[] = [
  { value: "react", label: "React" },
  { value: "vite", label: "Vite" },
  { value: "ant", label: "Ant Design" },
];

const tableData: DemoRow[] = [
  { key: "1", name: "Alice", age: 24, status: "active" },
  { key: "2", name: "Bob", age: 30, status: "paused" },
  { key: "3", name: "Charlie", age: 28, status: "active" },
];

export default function Components() {
  const [selectValue, setSelectValue] = useState<string>("react");
  const [completionPercent, setCompletionPercent] = useState<number>(12);

  const checkboxItems = useMemo(
    () => [
      { label: "frontend", value: "frontend" as CheckboxValueType },
      { label: "backend", value: "backend" as CheckboxValueType },
      { label: "design", value: "design" as CheckboxValueType },
    ],
    [],
  );

  const [checkedValues, setCheckedValues] = useState<CheckboxValueType[]>([
    "frontend",
  ]);
  const [checkedValuessec, setCheckedValuesSec] = useState<CheckboxValueType[]>(
    ["frontend"],
  );

  const [switchOn, setSwitchOn] = useState(true);
  const [radioValue, setRadioValue] = useState<string>("A");

  const [modalOpen, setModalOpen] = useState(false);

  const [dateValue, setDateValue] = useState<Dayjs | null>(null);
  const [rangeValue, setRangeValue] = useState<
    [Dayjs | null, Dayjs | null] | null
  >(null);

  const columns = useMemo<TableColumnsType<DemoRow>>(
    () => [
      { title: "Name", dataIndex: "name", key: "name" },
      { title: "Age", dataIndex: "age", key: "age" },
      {
        title: "Status",
        dataIndex: "status",
        key: "status",
        render: (v) =>
          v === "active" ? (
            <Badge status="success" text="Active" />
          ) : (
            <Badge status="default" text="Paused" />
          ),
      },
    ],
    [],
  );

  const handleCheckboxChange = useCallback(
    (vals: CheckboxValueType[]) => {
      const next = vals as string[];
      const added = next.find((v) => !checkedValues.includes(v));
      setCheckedValues(added ? [added] : []);
    },
    [checkedValues],
  );

  return (
    <Flex style={{ padding: 24 }} vertical gap={16}>
      <Flex vertical gap={8}>
        <Title level={3} style={{ margin: 0 }}>
          Components Playground (Ant Design)
        </Title>
        <Typography.Text type="secondary">
          Демо разных UI-компонентов: используем Card + секции и минимальные
          мок-данные.
        </Typography.Text>
      </Flex>

      <Card bordered={false} style={{ borderRadius: 12 }}>
        <Flex gap={12} wrap="wrap">
          <Badge count={selectValue} showZero />
          <Badge
            status={switchOn ? "success" : "default"}
            text={switchOn ? "Switch ON" : "Switch OFF"}
          />
        </Flex>
      </Card>

      {/* Select + Table */}
      <Card bordered={false} style={{ borderRadius: 12 }}>
        <Title level={4} style={{ marginTop: 0 }}>
          Select (mock) & Table (mock)
        </Title>

        <Space direction="vertical" size={12} style={{ width: "100%" }}>
          <Flex gap={12} align="center" wrap>
            <Typography.Text strong style={{ minWidth: 90 }}>
              Select:
            </Typography.Text>
            <Select
              value={selectValue}
              onChange={(v) => setSelectValue(v)}
              style={{ width: 240 }}
              options={selectOptions}
              placeholder="Choose"
            />
            <Typography.Text type="secondary">
              Выбрано: {selectValue}
            </Typography.Text>
          </Flex>

          <Table<DemoRow>
            columns={columns}
            dataSource={tableData}
            pagination={false}
          />
        </Space>
      </Card>

      {/* Checkbox */}
      <Card bordered={false} style={{ borderRadius: 12 }}>
        <Title level={4} style={{ marginTop: 0 }}>
          Checkbox
        </Title>

        <Space direction="vertical" size={12}>
          <Checkbox.Group
            options={checkboxItems}
            value={checkedValues}
            onChange={handleCheckboxChange}
          />
          <Typography.Text type="secondary">
            Выбрано: {checkedValues.join(", ") || "—"}
          </Typography.Text>
        </Space>
      </Card>
      <Card bordered={false} style={{ borderRadius: 12 }}>
        <Title level={4} style={{ marginTop: 0 }}>
          Checkbox
        </Title>

        <Space direction="vertical" size={12}>
          <Checkbox.Group
            options={checkboxItems}
            value={checkedValuessec}
            onChange={(vals) => setCheckedValuesSec(vals as string[])}
          />
          <Typography.Text type="secondary">
            Выбрано: {checkedValuessec.join(", ") || "—"}
          </Typography.Text>
        </Space>
      </Card>

      {/* Input/TextArea */}
      <Card bordered={false} style={{ borderRadius: 12 }}>
        <Title level={4} style={{ marginTop: 0 }}>
          Input & TextArea
        </Title>

        <Space direction="vertical" size={12} style={{ width: "100%" }}>
          <Input
            placeholder="Input"
            defaultValue="Hello"
            style={{ maxWidth: 420 }}
          />
          <Input.TextArea
            placeholder="TextArea"
            autoSize={{ minRows: 3, maxRows: 6 }}
            defaultValue="Some text..."
          />
        </Space>
      </Card>

      {/* Button + Modal */}
      <Card bordered={false} style={{ borderRadius: 12 }}>
        <Title level={4} style={{ marginTop: 0 }}>
          Button & Modal
        </Title>

        <Space wrap>
          <Button type="primary" onClick={() => setModalOpen(true)}>
            Открыть Modal
          </Button>
          <Button>Default</Button>
          <Button danger>Danger</Button>
        </Space>

        <Modal
          title="Пример Modal"
          open={modalOpen}
          onOk={() => setModalOpen(false)}
          onCancel={() => setModalOpen(false)}
          Matrix
          okText="Готово"
          destroyOnClose
        >
          <Typography.Text>
            Это демо модального окна. Используется локальное состояние:{" "}
            <code>modalOpen</code>.
          </Typography.Text>
        </Modal>
      </Card>

      {/* Switch */}
      <Card bordered={false} style={{ borderRadius: 12 }}>
        <Title level={4} style={{ marginTop: 0 }}>
          Switch
        </Title>

        <Flex gap={12} align="center">
          <Switch checked={switchOn} onChange={setSwitchOn} />
          <Typography.Text type="secondary">
            Switch: {switchOn ? "ON" : "OFF"}
          </Typography.Text>
        </Flex>
      </Card>

      {/* Radio */}
      <Card bordered={false} style={{ borderRadius: 12 }}>
        <Title level={4} style={{ marginTop: 0 }}>
          Radio
        </Title>

        <Radio.Group
          value={radioValue}
          onChange={(e) => setRadioValue(e.target.value)}
        >
          <Space direction="vertical">
            <Radio value="A">Option A</Radio>
            <Radio value="B">Option B</Radio>
            <Radio value="C">Option C</Radio>
          </Space>
        </Radio.Group>

        <Typography.Text type="secondary">
          Выбрано: {radioValue}
        </Typography.Text>
      </Card>

      {/* DatePicker / RangePicker */}
      <Card bordered={false} style={{ borderRadius: 12 }}>
        <Title level={4} style={{ marginTop: 0 }}>
          DatePicker & RangePicker
        </Title>

        <Space direction="vertical" size={12}>
          <DatePicker
            value={dateValue}
            onChange={(v) => setDateValue(v ? (v as unknown as Dayjs) : null)}
          />
          <DatePicker.RangePicker
            value={rangeValue as any}
            onChange={(v) => setRangeValue(v as any)}
          />
        </Space>
      </Card>

      {/* Tabs */}
      <Card bordered={false} style={{ borderRadius: 12 }}>
        <Title level={4} style={{ marginTop: 0 }}>
          Tabs
        </Title>

        <Tabs
          items={[
            {
              key: "1",
              label: "Tab 1",
              children: (
                <Typography.Text type="secondary">
                  Контент первого таба.
                </Typography.Text>
              ),
            },
            {
              key: "2",
              label: "Tab 2",
              children: (
                <Typography.Text>
                  Можно размещать любые компоненты.
                </Typography.Text>
              ),
            },
            {
              key: "3",
              label: "Tab 3",
              children: (
                <List
                  size="small"
                  bordered
                  dataSource={["Item 1", "Item 2", "Item 3"]}
                  renderItem={(it) => <List.Item>{it}</List.Item>}
                />
              ),
            },
          ]}
        />
      </Card>

      {/* Progress + Spin + Alert */}
      <Card bordered={false} style={{ borderRadius: 12 }}>
        <Title level={4} style={{ marginTop: 0 }}>
          Progress, Spin & Alert
        </Title>

        <Space direction="vertical" size={12}>
          <Progress
            percent={completionPercent}
            status={switchOn ? "active" : "normal"}
          />

          <Flex gap={12} align="center">
            <Typography.Text style={{ width: 24, textAlign: "right" }}>
              0
            </Typography.Text>
            <Slider
              min={0}
              max={100}
              value={completionPercent}
              onChange={setCompletionPercent}
              style={{ width: 260 }}
            />
            <Typography.Text style={{ width: 42 }}>
              {" "}
              {completionPercent}%
            </Typography.Text>
            <Typography.Text type="secondary">100</Typography.Text>
          </Flex>
          <Flex gap={12} align="center">
            <Spin />
            <Typography.Text type="secondary">Показан Spin</Typography.Text>
          </Flex>

          <Alert
            type="info"
            message="Info Alert"
            description="Демо Alert от Ant Design."
            showIcon
          />
        </Space>
      </Card>
    </Flex>
  );
}
