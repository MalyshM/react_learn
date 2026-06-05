import { useMemo, useState } from 'react'
import {
  Badge,
  Button,
  Checkbox,
  Card,
  Flex,
  Input,
  Layout,
  List,
  Modal,

  Select,
  Space,
  Typography,
} from 'antd'
import type { CheckboxChangeEvent } from 'antd/es/checkbox'

import Board from '../components/board'
import Column from '../components/column'
import CardItem from '../components/card'

// В этом задании часть UI-компонентов визуально собрана в отдельные файлы,
// но вся логика страницы канбана (данные, добавление, модалка) — в этом файле.

const { Header, Content } = Layout
const { Title, Text } = Typography

type CardData = {
  id: string
  title: string
  description?: string
  tags?: string[]
  done?: boolean
}

type ColumnData = {
  id: string
  title: string
  cards: CardData[]
}

function makeId(prefix: string) {
  return `${prefix}_${Math.random().toString(16).slice(2)}_${Date.now()}`
}

export default function Kanban() {
  const [columns, setColumns] = useState<ColumnData[]>([
    {
      id: 'todo',
      title: 'To do',
      cards: [
        { id: makeId('c'), title: 'Подумать про UI', description: 'Kanban + страница компонентов' },
        {
          id: makeId('c'),
          title: 'Добавить Ant Design',
          description: 'Подключить стили и компоненты',
          tags: ['frontend'],
        },
      ],
    },
    {
      id: 'in_progress',
      title: 'In progress',
      cards: [
        { id: makeId('c'), title: 'Сделать колонки', description: 'AntD Layout/Row/Col + Card' },
      ],
    },
    {
      id: 'done',
      title: 'Done',
      cards: [{ id: makeId('c'), title: 'Запустить dev server', description: 'Проверить сборку' }],
    },
  ])

  // Простая форма добавления карточки (все в этом файле, как просили)
  const [addOpen, setAddOpen] = useState(false)
  const [addTitle, setAddTitle] = useState('')
  const [addDescription, setAddDescription] = useState('')
  const [addTag, setAddTag] = useState<string | undefined>(undefined)
  const [addDone, setAddDone] = useState(false)
  const [targetColumnId, setTargetColumnId] = useState<string>('todo')

  const tagOptions = useMemo(() => ['frontend', 'backend', 'learning', 'design'], [])

  function openAdd(columnId: string) {
    setTargetColumnId(columnId)
    setAddTitle('')
    setAddDescription('')
    setAddTag(undefined)
    setAddDone(false)
    setAddOpen(true)
  }

  function onToggleDone(e: CheckboxChangeEvent) {
    setAddDone(e.target.checked)
  }

  function submitAdd() {
    const title = addTitle.trim()
    if (!title) return

    const newCard: CardData = {
      id: makeId('card'),
      title,
      description: addDescription.trim() || undefined,
      tags: addTag ? [addTag] : undefined,
      done: addDone,
    }

    setColumns((prev) =>
      prev.map((col) =>
        col.id === targetColumnId ? { ...col, cards: [newCard, ...col.cards] } : col,
      ),
    )

    setAddOpen(false)
  }

  // Упрощенная модель: удаляем/редактируем локально карточки
  function removeCard(columnId: string, cardId: string) {
    setColumns((prev) =>
      prev.map((col) => (col.id === columnId ? { ...col, cards: col.cards.filter((c) => c.id !== cardId) } : col)),
    )
  }

  return (
    <Layout>
      <Header
        style={{
          paddingInline: 24,
          background: 'transparent',
          borderBottom: '1px solid rgba(0,0,0,0.06)',
        }}
      >
        <Flex align="center" justify="space-between" gap={16} style={{ width: '100%' }}>
          <div>
            <Title level={3} style={{ margin: 0 }}>
              Что такое Kanban и зачем он нужен?
            </Title>
            <Text type="secondary">
              Kanban помогает визуализировать работу: задачи проходят путь от идеи до завершения.
              Доска уменьшает хаос и позволяет быстрее видеть статус и узкие места.
            </Text>
          </div>
          <Flex gap={12} align="center">
            <Badge count={columns.reduce((acc, c) => acc + c.cards.length, 0)} showZero />
          </Flex>
        </Flex>
      </Header>

      <Content style={{ padding: 24 }}>
        <Card
          style={{
            borderRadius: 12,
            marginBottom: 16,
          }}
        >
          <Space wrap>
            <Select
              style={{ width: 220 }}
              value={targetColumnId}
              onChange={(v) => setTargetColumnId(v)}
              options={columns.map((c) => ({ label: c.title, value: c.id }))}
            />
            <Button type="primary" onClick={() => openAdd(targetColumnId)}>
              Добавить карточку
            </Button>
          </Space>
        </Card>

        <div style={{ overflowX: 'auto' }}>
          <Board>
            {columns.map((col) => (
              <Column key={col.id} title={col.title} onAdd={() => openAdd(col.id)}>
                <List
                  size="small"
                  dataSource={col.cards}
                  renderItem={(item) => (
                    <List.Item style={{ padding: 0 }}>
                      <CardItem
                        title={item.title}
                        description={item.description}
                        tags={item.tags}
                        done={!!item.done}
                        onDelete={() => removeCard(col.id, item.id)}
                      />
                    </List.Item>
                  )}
                />
              </Column>
            ))}
          </Board>
        </div>

        <Modal
          title="Добавить карточку"
          open={addOpen}
          onOk={submitAdd}
          onCancel={() => setAddOpen(false)}
          okText="Добавить"
          destroyOnClose
        >
          <Space direction="vertical" style={{ width: '100%' }} size={12}>
            <Input
              placeholder="Название"
              value={addTitle}
              onChange={(e) => setAddTitle(e.target.value)}
            />
            <Input.TextArea
              placeholder="Описание (необязательно)"
              value={addDescription}
              onChange={(e) => setAddDescription(e.target.value)}
              autoSize={{ minRows: 3, maxRows: 6 }}
            />
            <Select
              allowClear
              placeholder="Тег (необязательно)"
              value={addTag}
              onChange={(v) => setAddTag(v)}
              options={tagOptions.map((t) => ({ label: t, value: t }))}
            />
            <Checkbox checked={addDone} onChange={onToggleDone}>
              Отметить как done
            </Checkbox>
          </Space>
        </Modal>
      </Content>
    </Layout>
  )
}

