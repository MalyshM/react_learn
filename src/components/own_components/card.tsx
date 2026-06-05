import { Button, Card, Typography, List, Modal, Input, Flex } from "antd";
import { useState } from "react";
const { Text, Title } = Typography;
type OwnCardProps = {
  enumText: string;
  title: string;
  description?: string;
  onDelete: (enumText: string, title: string) => void;
  onUpdate: (
    enumText: string,
    old_title: string,
    title: string,
    description?: string,
  ) => void;
};

export default function OwnCard({
  enumText,
  title,
  description,
  onDelete,
  onUpdate,
}: OwnCardProps) {
  const [modalOpen, setModalOpen] = useState(false);
  const [taskTitle, setTaskTitle] = useState(title);
  const [taskDescription, settaskDescription] = useState(description);
  return (
    <Card style={{ width: "100%", height: "100%" }}>
      <Flex justify="space-between" align="center" style={{ marginBottom: 8 }}>
        <Title level={2} style={{ margin: 0 }}>
          {title}
        </Title>
        <Flex gap={4}>
          <Button size="small" onClick={() => onDelete(enumText, title)}>
            Удалить
          </Button>
          <Button size="small" onClick={() => setModalOpen(true)}>
            Редактировать
          </Button>
        </Flex>
      </Flex>

      {/* <Flex justify="end" align={"center"}>
        <Button onClick={() => onDelete(enumText, title)}>Удалить</Button>
        <Button onClick={() => setModalOpen(true)}>Редактировать</Button>
      </Flex>
      <Flex justify="center" align={"center"}>
        <Title>{title}</Title>
      </Flex> */}

      <Text>{description}</Text>
      <Modal
        title="Добавить задачу"
        open={modalOpen}
        onOk={() => {
          onUpdate(enumText, title, taskTitle, taskDescription);
          setModalOpen(false);
        }}
        onCancel={() => setModalOpen(false)}
      >
        <Input
          placeholder="Название"
          value={taskTitle}
          onChange={(e) => setTaskTitle(e.target.value)}
        ></Input>
        <Input
          placeholder="Описание"
          value={taskDescription}
          onChange={(e) => settaskDescription(e.target.value)}
        ></Input>
      </Modal>
    </Card>
  );
}
