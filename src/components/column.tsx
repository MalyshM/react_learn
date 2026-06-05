import { Card, Flex, Typography, Button } from "antd";
import type { PropsWithChildren } from "react";

const { Title } = Typography;

type Props = PropsWithChildren<{ title: string; onAdd?: () => void }>;

export default function Column({ title, onAdd, children }: Props) {
  return (
    <Card
      style={{
        width: 280,
        borderRadius: 12,
        background: "rgba(255,255,255,0.6)",
        backdropFilter: "blur(6px)",
      }}
      bodyStyle={{ padding: 12 }}
      size="small"
    >
      <Flex justify="space-between" align="center" style={{ marginBottom: 8 }}>
        <Title level={5} style={{ margin: 0 }}>
          {title}
        </Title>
        {onAdd ? (
          <Button size="small" onClick={onAdd}>
            +
          </Button>
        ) : null}
      </Flex>
      {children}
    </Card>
  );
}
