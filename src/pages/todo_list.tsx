import { Input, Layout, Modal, Table, Typography } from "antd";
const { Header, Content } = Layout;
const { Title, Text } = Typography;
import type { TableColumnsType } from "antd";
import { OwnBoard } from "../components/own_components/board";
import OwnColumn from "../components/own_components/column";
import OwnCardProps from "../components/own_components/card";

import { useState } from "react";
import OwnCard from "../components/own_components/card";

type Matrix = {
  key: string;
  quadrant: string;
  importance: string;
  urgency: string;
  what_to_do: string;
};

const matrix_cols: TableColumnsType<Matrix> = [
  {
    title: "Квадрант",
    dataIndex: "quadrant",
    key: "quadrant",
  },
  {
    title: "Важность",
    dataIndex: "importance",
    key: "importance",
  },
  {
    title: "Срочность",
    dataIndex: "urgency",
    key: "urgency",
  },
  {
    title: "Что делать?",
    dataIndex: "what_to_do",
    key: "what_to_do",
  },
];
const A = "Важное и срочное";
const B = "Важное и не срочное";
const C = "Не важное и срочное";
const D = "Не важное и не срочное";

const matrix_values: Matrix[] = [
  {
    key: "1",
    quadrant: "A",
    importance: "Важное",
    urgency: "Срочное",
    what_to_do: "Делать сразу (кризисы, дедлайны, «пожары»",
  },
  {
    key: "2",
    quadrant: "B",
    importance: "Важное",
    urgency: "Не срочное",
    what_to_do: "Планировать (стратегия, развитие, обучение)",
  },
  {
    key: "3",
    quadrant: "C",
    importance: "Не важное",
    urgency: "Срочное",
    what_to_do: "Делегировать (рутина, чужие задачи)",
  },
  {
    key: "4",
    quadrant: "D",
    importance: "Не важное",
    urgency: "Не срочное",
    what_to_do: "Удалить (соцсети, пустые развлечения)",
  },
];

export default function TODOList() {
  const [modalOpen, setModalOpen] = useState(false);
  const [columnId, setColumnId] = useState("");

  const [taskTitle, setTaskTitle] = useState("");
  const [taskDescription, settaskDescription] = useState("");
  const [tasks, setTasks] = useState<OwnCardProps[]>([]);

  function onDelete(enumText: string, old_title: string) {
    setTasks(
      tasks.filter(
        (task) => !(task.enumText === enumText && task.title === old_title),
      ),
    );
  }

  function onUpdate(
    enumText: string,
    old_title: string,
    title: string,
    description?: string,
  ) {
    setTasks(
      tasks.map((task) =>
        task.enumText === enumText && task.title === old_title
          ? { ...task, title, description }
          : task,
      ),
    );
  }

  function addTask() {
    const title = taskTitle.trim();
    if (!title) {
      return;
    }

    const card: OwnCardProps = {
      enumText: columnId,
      title: title,
      description: taskDescription.trim() || undefined,
    };
    const old = tasks;
    setTasks([...old, card]);

    clearState();
  }
  function getChildren(enumText: string) {
    return tasks
      .filter((task) => task.enumText === enumText)
      .map((task) => (
        <OwnCard
          key={task.title} // или уникальный id, если есть
          enumText={task.enumText}
          title={task.title}
          description={task.description}
          onDelete={onDelete}
          onUpdate={onUpdate}
        />
      ));
  }

  function clearState() {
    setTaskTitle("");
    settaskDescription("");
    setModalOpen(false);
  }
  return (
    <Layout>
      <Header>
        <Title>Матрица Эйзенхаузера</Title>
      </Header>
      <Content>
        <Table<Matrix>
          columns={matrix_cols}
          dataSource={matrix_values}
          pagination={false}
        ></Table>
        <OwnBoard>
          {[
            <OwnColumn
              key={A}
              title={A}
              onAdd={() => {
                setModalOpen(true);
                setColumnId(A);
              }}
              children={getChildren(A)}
            ></OwnColumn>,
            <OwnColumn
              key={B}
              title={B}
              onAdd={() => {
                setModalOpen(true);
                setColumnId(B);
              }}
              children={getChildren(B)}
            ></OwnColumn>,
            <OwnColumn
              key={C}
              title={C}
              onAdd={() => {
                setModalOpen(true);
                setColumnId(C);
              }}
              children={getChildren(C)}
            ></OwnColumn>,
            <OwnColumn
              key={D}
              title={D}
              onAdd={() => {
                setModalOpen(true);
                setColumnId(D);
              }}
              children={getChildren(D)}
            ></OwnColumn>,
            // <OwnColumn title="Не важное и не срочное"></OwnColumn>,
            // <OwnColumn title="Не важное и не срочное"></OwnColumn>,
            // <OwnColumn title="Не важное и не срочное"></OwnColumn>,
            // <OwnColumn title="Не важное и не срочное"></OwnColumn>,
            // <OwnColumn title="Не важное и не срочное"></OwnColumn>,
            // <OwnColumn title="Не важное и не срочное"></OwnColumn>,
          ]}
        </OwnBoard>
        <Modal
          title="Добавить задачу"
          open={modalOpen}
          onOk={addTask}
          onCancel={clearState}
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
      </Content>
    </Layout>
  );
}
