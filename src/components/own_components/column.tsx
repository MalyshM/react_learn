import { Button, Card, Flex, List, Typography } from "antd";
import type { PropsWithChildren } from "react";
const { Title } = Typography;
type Props = PropsWithChildren<{
  title: string;
  onAdd?: () => void;
}>;

export default function OwnColumn({ title, onAdd, children }: Props) {
  return (
    <Card style={{ width: "100%", height: "100%" }}>
      <Flex justify="space-between" align="center">
        <Title>{title}</Title>
        {onAdd ? (
          <Button title="Добавить дело" onClick={onAdd}>
            Добавить дело
          </Button>
        ) : null}
      </Flex>
      <List>{children}</List>
    </Card>
  );
}
